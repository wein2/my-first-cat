import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { CH4, UI, fill } from '../config/content.js';
import { TOY_SPOTS } from '../config/room.js';
import Room from '../room/Room.jsx';
import Particles from '../components/ui/Particles.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { FeedbackToast } from '../components/ui/FeedbackToast.jsx';
import { play, stop } from '../audio/sfx.js';
import MissionStrip from './ch4/MissionStrip.jsx';
import FeedingSheet from './ch4/FeedingSheet.jsx';
import WaterSheet from './ch4/WaterSheet.jsx';
import LitterMiniGame from './ch4/LitterMiniGame.jsx';
import PlayLessonCard from './ch4/PlayLessonCard.jsx';
import RestCard from './ch4/RestCard.jsx';
import CelebrationOverlay from './ch4/CelebrationOverlay.jsx';

const MISSION_ORDER = ['feeding', 'water', 'litter', 'play', 'rest'];

export default function Chapter4Day() {
  const { state, dispatch, actions } = useGame();
  const catRef = useRef(null);
  const [catReady, setCatReady] = useState(false);
  const timersRef = useRef([]);

  // Find first incomplete mission
  const currentMission =
    MISSION_ORDER.find((id) => !state.daily?.[id]) || 'allDone';

  // Modal / Sheet visibility states
  const [activeSheet, setActiveSheet] = useState(null); // 'feeding' | 'water' | 'litter' | null
  const [showWaterLesson, setShowWaterLesson] = useState(false);
  const [isDrinking, setIsDrinking] = useState(false);
  const [showLitterLesson, setShowLitterLesson] = useState(false);

  // Play Mission States
  const [playCatches, setPlayCatches] = useState(0);
  const [toySpotId, setToySpotId] = useState(null);
  const [toyPosition, setToyPosition] = useState(null);
  const [showPlayLessons, setShowPlayLessons] = useState(false);
  const [scratchBonusDone, setScratchBonusDone] = useState(false);
  const isPouncingRef = useRef(false);

  // Rest & Bonding Mission States
  const [restPhase, setRestPhase] = useState('prep'); // 'prep' | 'sleeping' | 'petting' | 'done'
  const [blanketAdded, setBlanketAdded] = useState(false);
  const [roomDimmed, setRoomDimmed] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const lastPetTimeRef = useRef(0);
  const petConfirmTimerRef = useRef(null);
  const unconfirmedPetRef = useRef(false);
  const sleepTimerRef = useRef(null);
  const hasWokenUpRef = useRef(false);
  const hasStartedSleepRef = useRef(false);

  // Script / interaction busy guard (spam-tap protection)
  const [isBusy, setIsBusy] = useState(false);
  const isBusyRef = useRef(false);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState(null);
  const [toastType, setToastType] = useState('success');

  const showToast = useCallback((msg, type = 'success') => {
    setToastMessage(msg);
    setToastType(type);
  }, []);

  // Success stars particle burst
  const [starsBurst, setStarsBurst] = useState(0);

  // Track which missions have completed their intro script
  const completedIntrosRef = useRef({});
  const activeScriptRef = useRef(false);

  // Show intro only on first entry into Chapter 4
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    let hasSeenIntro = false;
    try {
      hasSeenIntro = Boolean(window.sessionStorage?.getItem('myFirstCat.ch4IntroSeen'));
    } catch {
      hasSeenIntro = false;
    }
    const anyDailyDone = Object.values(state.daily || {}).some(Boolean);
    return !hasSeenIntro && !anyDailyDone;
  });

  const dismissIntro = useCallback(() => {
    setShowIntro(false);
    try {
      window.sessionStorage?.setItem('myFirstCat.ch4IntroSeen', 'true');
    } catch {
      // safe fallback
    }
  }, []);

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
      if (sleepTimerRef.current) {
        clearTimeout(sleepTimerRef.current);
        sleepTimerRef.current = null;
      }
      if (petConfirmTimerRef.current) {
        clearTimeout(petConfirmTimerRef.current);
        petConfirmTimerRef.current = null;
      }
      stop('purr');
      stop('eat');
      stop('drink');
      stop('scratch');
      stop('meowHungry');
    };
  }, []);

  const addTimer = useCallback((fn, delay) => {
    const id = setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  // Track missions that have undergone initial entry object sync
  const initializedMissionsRef = useRef({});

  // Synchronize object states when a mission is first entered or on load/refresh.
  // Invariants:
  // - Completed feeding => foodBowl empty
  // - Completed water => waterBowl full
  // - Completed litter => litterTray clean
  // - Completed play => toy stationary
  // - Completed rest => bed vacant
  // Never overwrite in-progress objects during active missions.
  useEffect(() => {
    // 1. Maintain invariant states for completed missions
    if (state.daily?.feeding && state.objects.foodBowl !== 'empty') {
      dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'foodBowl', status: 'empty' } });
    }
    if (state.daily?.water && state.objects.waterBowl !== 'full') {
      dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'waterBowl', status: 'full' } });
    }
    if (state.daily?.litter && state.objects.litterTray !== 'clean') {
      dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'litterTray', status: 'clean' } });
    }
    if (state.daily?.play && state.objects.toy !== 'stationary') {
      dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'toy', status: 'stationary' } });
    }
    if (state.daily?.rest && state.objects.bed !== 'vacant') {
      dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'bed', status: 'vacant' } });
    }

    // 2. Set initial object states when entering an active (incomplete) mission for the first time
    if (!initializedMissionsRef.current[currentMission]) {
      initializedMissionsRef.current[currentMission] = true;

      if (currentMission === 'feeding' && !state.daily?.feeding) {
        if (state.objects.foodBowl !== 'empty') {
          dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'foodBowl', status: 'empty' } });
        }
        if (state.objects.waterBowl !== 'empty') {
          dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'waterBowl', status: 'empty' } });
        }
        if (state.objects.litterTray !== 'dirty') {
          dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'litterTray', status: 'dirty' } });
        }
      } else if (currentMission === 'water' && !state.daily?.water) {
        if (state.objects.waterBowl !== 'full' && state.objects.waterBowl !== 'empty') {
          dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'waterBowl', status: 'empty' } });
        }
      } else if (currentMission === 'litter' && !state.daily?.litter) {
        if (state.objects.litterTray !== 'clean' && state.objects.litterTray !== 'dirty') {
          dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'litterTray', status: 'dirty' } });
        }
      } else if (currentMission === 'play' && !state.daily?.play) {
        if (state.objects.toy !== 'stationary') {
          dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'toy', status: 'stationary' } });
        }
      } else if (currentMission === 'rest' && !state.daily?.rest) {
        if (state.objects.bed !== 'vacant') {
          dispatch({ type: actions.SET_OBJECT, payload: { objectId: 'bed', status: 'vacant' } });
        }
      }
    }
  }, [currentMission, state.daily, state.objects, dispatch, actions]);

  // Run scripted intro once per mission entry (never while a mini-game sheet is open)
  useEffect(() => {
    if (!catReady) return;
    const cat = catRef.current;
    if (!cat) return;
    if (activeSheet !== null) return;
    if (currentMission === 'allDone') return;

    if (completedIntrosRef.current[currentMission]) {
      return;
    }

    if (activeScriptRef.current) {
      return;
    }

    let cancelled = false;

    const runIntroScript = async () => {
      activeScriptRef.current = true;
      isBusyRef.current = true;
      setIsBusy(true);

      try {
        if (currentMission === 'feeding') {
          await cat.walkTo('foodBowl');
          if (cancelled) return;
          play('meowHungry');
          cat.perform('meowing', { ms: 1500, bubble: 'food' });
          await new Promise((resolve) => addTimer(resolve, 1500));
          if (cancelled) return;
        } else if (currentMission === 'water') {
          await cat.walkTo('waterBowl');
          if (cancelled) return;
          play('meowHungry');
          cat.perform('meowing', { ms: 1500, bubble: 'water' });
          await new Promise((resolve) => addTimer(resolve, 1500));
          if (cancelled) return;
        } else if (currentMission === 'litter') {
          await cat.walkTo('litterTray');
          if (cancelled) return;
          // Sniff dirty tray (hesitating ~700ms)
          cat.perform('hesitating', { ms: 700 });
          await new Promise((resolve) => addTimer(resolve, 700));
          if (cancelled) return;
          // Annoyed by smelly tray (~1200ms)
          cat.perform('annoyed', { ms: 1200 });
          await new Promise((resolve) => addTimer(resolve, 1200));
          if (cancelled) return;
          // Step back away from smelly tray
          await cat.walkTo('toy');
          if (cancelled) return;
          // Show litter thought bubble (NOT space)
          cat.setBubble('litter');
        } else if (currentMission === 'play') {
          await cat.walkTo('toy');
          if (cancelled) return;
          cat.perform('playing', { ms: 1400, bubble: 'toy' });
          await new Promise((resolve) => addTimer(resolve, 1400));
          if (cancelled) return;
        } else if (currentMission === 'rest') {
          // Arriving at the bed during intro must NOT trigger sleeping (User Constraint 2)
          await cat.walkTo('bedFront');
          if (cancelled) return;
          cat.perform('yawning', { ms: 1300, bubble: 'zzz' });
          await new Promise((resolve) => addTimer(resolve, 1300));
          if (cancelled) return;
        }

        if (!cancelled) {
          completedIntrosRef.current[currentMission] = true;
        }
      } catch (err) {
        if (err !== 'cancelled') console.error('Intro script error:', err);
      } finally {
        activeScriptRef.current = false;
        isBusyRef.current = false;
        setIsBusy(false);
      }
    };

    runIntroScript();

    return () => {
      cancelled = true;
      activeScriptRef.current = false;
      isBusyRef.current = false;
      setIsBusy(false);
    };
  }, [currentMission, catReady, activeSheet, addTimer]);

  // Complete a mission task with sound, particles, and 1s pause
  const completeCurrentMission = useCallback((missionId) => {
    play('success');
    setStarsBurst((prev) => prev + 1);

    addTimer(() => {
      dispatch({ type: actions.COMPLETE_TASK, payload: missionId });
    }, 1000);
  }, [dispatch, actions, addTimer]);

  // Custom autoReact handler for Chapter 4 (§4 & User Change 3)
  const handleAutoReact = useCallback(({ type, pointId, phase }) => {
    const cat = catRef.current;

    // Feeding reactive eating sequence
    if (type === 'eating') {
      if (phase === 'start') {
        addTimer(() => {
          dispatch({
            type: actions.SET_OBJECT,
            payload: { objectId: 'foodBowl', status: 'half' },
          });
        }, 1200);
      } else if (phase === 'finish') {
        dispatch({
          type: actions.SET_OBJECT,
          payload: { objectId: 'foodBowl', status: 'empty' },
        });

        if (cat) {
          cat.perform('happy', { ms: 1500, bubble: 'hearts' });
        }

        addTimer(() => {
          completeCurrentMission('feeding');
        }, 1500);
      }
    }

    // Drinking reactive sequence
    if (type === 'drinking') {
      if (phase === 'start') {
        setIsDrinking(true);
      } else if (phase === 'finish') {
        setIsDrinking(false);
        if (cat) {
          cat.perform('happy', { ms: 1500, bubble: 'hearts' });
        }
      }
    }
  }, [dispatch, actions, addTimer, completeCurrentMission]);

  // Arrival handler safety net (User Change 2)
  const handleArrive = useCallback((pointId, objectsNow) => {
    const cat = catRef.current;
    if (!cat) return;

    if (currentMission === 'feeding' && pointId === 'foodBowl' && objectsNow?.foodBowl === 'full') {
      cat.perform('eating', { ms: 2000, next: 'idle' });
      handleAutoReact({ type: 'eating', pointId: 'foodBowl', phase: 'start' });
      addTimer(() => {
        handleAutoReact({ type: 'eating', pointId: 'foodBowl', phase: 'finish' });
      }, 2000);
    } else if (currentMission === 'water' && pointId === 'waterBowl' && objectsNow?.waterBowl === 'full') {
      cat.perform('drinking', { ms: 2000, next: 'idle' });
      handleAutoReact({ type: 'drinking', pointId: 'waterBowl', phase: 'start' });
      addTimer(() => {
        handleAutoReact({ type: 'drinking', pointId: 'waterBowl', phase: 'finish' });
      }, 2000);
    }
  }, [currentMission, handleAutoReact, addTimer]);

  // --- Play Mission Handlers ---
  const handleToyTap = useCallback(async () => {
    if (isPouncingRef.current || isBusyRef.current || playCatches >= 3) return;
    isPouncingRef.current = true;
    isBusyRef.current = true;
    setIsBusy(true);

    // Choose next spot from TOY_SPOTS, avoiding current toy spot and cat's current spot
    const catAt = catRef.current?.state?.at;
    const availableSpots = TOY_SPOTS.filter(
      (spot) => spot.id !== toySpotId && spot.pointId !== catAt
    );
    const nextSpot =
      availableSpots[Math.floor(Math.random() * availableSpots.length)] ||
      TOY_SPOTS.find((s) => s.id !== toySpotId) ||
      TOY_SPOTS[0];

    setToySpotId(nextSpot.id);
    setToyPosition({ x: nextSpot.toyX, y: nextSpot.toyY });
    dispatch({
      type: actions.SET_OBJECT,
      payload: { objectId: 'toy', status: 'moving' },
    });
    play('pop');

    const cat = catRef.current;
    try {
      if (cat) {
        // Cat alertly watches toy move (300ms)
        await new Promise((resolve) => addTimer(resolve, 300));
        // Crouch / pounce prep (450ms)
        cat.perform('playing', { ms: 600 });
        await new Promise((resolve) => addTimer(resolve, 450));
        // Cat walks to the toy's approach point
        await cat.walkTo(nextSpot.pointId);
        // Pounce animation (350ms)
        cat.perform('playing', { ms: 500 });
        await new Promise((resolve) => addTimer(resolve, 350));

        // Catch! Settle toy, burst stars, sound
        dispatch({
          type: actions.SET_OBJECT,
          payload: { objectId: 'toy', status: 'stationary' },
        });
        play('success');
        setStarsBurst((s) => s + 1);
        cat.perform('happy', { ms: 800 });

        setPlayCatches((prev) => {
          const next = prev + 1;
          if (next >= 3) {
            setShowPlayLessons(true);
          }
          return next;
        });
      }
    } catch (err) {
      if (err !== 'cancelled') console.error('Play interaction error:', err);
    } finally {
      isPouncingRef.current = false;
      isBusyRef.current = false;
      setIsBusy(false);
    }
  }, [playCatches, toySpotId, dispatch, actions, addTimer]);

  const handleScratchPostTap = useCallback(async () => {
    if (isBusyRef.current || scratchBonusDone) return;
    isBusyRef.current = true;
    setIsBusy(true);
    const cat = catRef.current;
    try {
      if (cat) {
        await cat.walkTo('scratchingPost');
        cat.perform('scratching', { ms: 2000 });
        await new Promise((resolve) => addTimer(resolve, 2000));
        cat.perform('happy', { ms: 1200, bubble: 'hearts' });
        showToast(fill(CH4.play.scratchLesson, state.catName), 'success');
        setScratchBonusDone(true);
      }
    } catch (err) {
      if (err !== 'cancelled') console.error('Scratch error:', err);
    } finally {
      isBusyRef.current = false;
      setIsBusy(false);
    }
  }, [scratchBonusDone, state.catName, showToast, addTimer]);

  const handlePlayContinue = useCallback(() => {
    setShowPlayLessons(false);
    completeCurrentMission('play');
  }, [completeCurrentMission]);

  // --- Rest & Bonding Mission Handlers ---
  const handleAddBlanket = useCallback(() => {
    if (blanketAdded) return;
    setBlanketAdded(true);
    play('pop');
    const blanketStep = CH4.rest.prepSteps?.find((s) => s.id === 'blanket');
    if (blanketStep?.toast) {
      showToast(fill(blanketStep.toast, state.catName), 'success');
    }
  }, [blanketAdded, state.catName, showToast]);

  const handleTurnDownTV = useCallback(() => {
    if (roomDimmed) return;
    setRoomDimmed(true);
    play('pop');
    const quietStep = CH4.rest.prepSteps?.find((s) => s.id === 'quiet');
    if (quietStep?.toast) {
      showToast(fill(quietStep.toast, state.catName), 'success');
    }
  }, [roomDimmed, state.catName, showToast]);

  const handleWakeUp = useCallback(async () => {
    if (hasWokenUpRef.current) return;
    hasWokenUpRef.current = true;
    if (sleepTimerRef.current) {
      clearTimeout(sleepTimerRef.current);
      sleepTimerRef.current = null;
    }

    dispatch({
      type: actions.SET_OBJECT,
      payload: { objectId: 'bed', status: 'vacant' },
    });

    const cat = catRef.current;
    if (cat) {
      cat.setBehavior('idle');
      try {
        await cat.walkTo('bedFront');
      } catch {
        // safe fallback
      }
    }

    setRestPhase('petting');
  }, [dispatch, actions]);

  // Trigger sleep when both prep steps are completed
  useEffect(() => {
    if (currentMission !== 'rest') return;
    if (!blanketAdded || !roomDimmed) return;
    if (hasStartedSleepRef.current) return;

    hasStartedSleepRef.current = true;
    setRestPhase('sleeping');
    isBusyRef.current = true;
    setIsBusy(true);

    let cancelled = false;

    const startSleep = async () => {
      const cat = catRef.current;
      try {
        if (cat) {
          if (cat.state.at !== 'bed') {
            await cat.walkTo('bed');
          }
          if (cancelled) return;
          dispatch({
            type: actions.SET_OBJECT,
            payload: { objectId: 'bed', status: 'occupied' },
          });
          cat.setBehavior('sleeping');
          showToast(CH4.rest.sleepFact, 'info');
        }
      } catch (err) {
        if (err !== 'cancelled') console.error('Rest sleep error:', err);
      } finally {
        isBusyRef.current = false;
        setIsBusy(false);
      }

      if (!cancelled && !hasWokenUpRef.current) {
        sleepTimerRef.current = setTimeout(() => {
          handleWakeUp();
        }, 4000);
      }
    };

    startSleep();

    return () => {
      cancelled = true;
      if (sleepTimerRef.current) {
        clearTimeout(sleepTimerRef.current);
        sleepTimerRef.current = null;
      }
    };
  }, [currentMission, blanketAdded, roomDimmed, dispatch, actions, showToast, handleWakeUp]);

  // Handle taps on the kitten actor
  const handleCatTap = useCallback((tapResult) => {
    if (currentMission === 'rest') {
      if (restPhase === 'sleeping') {
        showToast(fill(CH4.rest.sleepingTap, state.catName), 'info');
        return;
      }

      if (restPhase === 'petting') {
        const now = Date.now();
        const timeSinceLastPet = now - lastPetTimeRef.current;

        // If an unconfirmed gentle pet was pending and a second tap arrives within 400ms (or kitten annoyed/quick):
        // Cancel the tentative pet, stop purr, decrement count, and show personal space hint.
        if (unconfirmedPetRef.current && (tapResult === 'quick' || tapResult === 'annoyed' || timeSinceLastPet < 400)) {
          if (petConfirmTimerRef.current) {
            clearTimeout(petConfirmTimerRef.current);
            petConfirmTimerRef.current = null;
          }
          unconfirmedPetRef.current = false;
          stop('purr');
          setPetCount((prev) => Math.max(0, prev - 1));
          showToast(fill(CH4.rest.annoyed, state.catName), 'retry');
          return;
        }

        // Annoyed reaction or tapped too quickly (< 600ms)
        if (tapResult === 'annoyed' || tapResult === 'quick' || timeSinceLastPet < 600) {
          showToast(fill(CH4.rest.annoyed, state.catName), 'retry');
          return;
        }

        if (tapResult === 'happy') {
          lastPetTimeRef.current = now;
          play('purr');
          unconfirmedPetRef.current = true;

          if (petConfirmTimerRef.current) {
            clearTimeout(petConfirmTimerRef.current);
          }

          setPetCount((prev) => prev + 1);

          petConfirmTimerRef.current = setTimeout(() => {
            unconfirmedPetRef.current = false;
            petConfirmTimerRef.current = null;
            setPetCount((currentCount) => {
              if (currentCount >= 3) {
                play('success');
                setStarsBurst((s) => s + 1);
                setRestPhase('done');
              }
              return currentCount;
            });
          }, 400);
        }
      }
    }
  }, [currentMission, restPhase, state.catName, showToast]);

  const handleRestContinue = useCallback(() => {
    completeCurrentMission('rest');
  }, [completeCurrentMission]);

  const handleCelebrationContinue = useCallback(() => {
    dispatch({ type: actions.COMPLETE_CHAPTER, payload: 4 });
  }, [dispatch, actions]);

  // Object Tap Handler (strict focus enforcement & alreadyFed exception)
  const handleObjectTap = useCallback((objectId) => {
    // Exception: Tapping food bowl after feeding is done shows alreadyFed
    if (objectId === 'foodBowl' && state.daily?.feeding) {
      showToast(fill(CH4.feeding.alreadyFed, state.catName), 'info');
      return;
    }

    // Determine target object for the active mission
    let targetObject = null;
    if (currentMission === 'feeding') targetObject = 'foodBowl';
    else if (currentMission === 'water') targetObject = 'waterBowl';
    else if (currentMission === 'litter') targetObject = 'litterTray';
    else if (currentMission === 'play') {
      if (playCatches < 3) targetObject = 'toy';
      else if (!scratchBonusDone) targetObject = 'scratchingPost';
    } else if (currentMission === 'rest') {
      if (restPhase === 'prep') targetObject = 'bed';
    }

    // Special handling for bed during rest sleeping
    if (objectId === 'bed' && currentMission === 'rest' && restPhase === 'sleeping') {
      showToast(fill(CH4.rest.sleepingTap, state.catName), 'info');
      return;
    }

    // If tapping an irrelevant object, show focusHint and DO NOT walk
    if (objectId !== targetObject) {
      const missionData = CH4.missions.find((m) => m.id === currentMission);
      const missionLabel = missionData ? missionData.label : currentMission;
      const hint = (CH4.focusHint || "Let's take care of {mission} first.").replace('{mission}', missionLabel);
      showToast(fill(hint, state.catName), 'retry');
      return;
    }

    // If script is currently walking/animating the cat, ignore taps on target
    if (isBusyRef.current) return;

    // Clear any transient toast before opening sheet or action
    setToastMessage(null);

    // Tapping the target object opens the respective mini-game/sheet or triggers action
    if (currentMission === 'feeding') {
      dismissIntro();
      setActiveSheet('feeding');
    } else if (currentMission === 'water') {
      dismissIntro();
      setActiveSheet('water');
    } else if (currentMission === 'litter') {
      dismissIntro();
      setActiveSheet('litter');
    } else if (currentMission === 'play') {
      if (objectId === 'toy' && playCatches < 3) {
        handleToyTap();
      } else if (objectId === 'scratchingPost' && playCatches >= 3 && !scratchBonusDone) {
        handleScratchPostTap();
      }
    } else if (currentMission === 'rest') {
      if (objectId === 'bed' && restPhase === 'prep') {
        if (!blanketAdded) {
          handleAddBlanket();
        } else {
          showToast(fill(CH4.rest.prompt, state.catName), 'info');
        }
      }
    }
  }, [
    currentMission,
    state.daily,
    state.catName,
    playCatches,
    scratchBonusDone,
    restPhase,
    blanketAdded,
    dismissIntro,
    showToast,
    handleToyTap,
    handleScratchPostTap,
    handleAddBlanket,
  ]);

  // --- Feeding / Water / Litter Sheet Handlers ---
  const handleFeedingPrepared = useCallback(() => {
    setActiveSheet(null);
    dispatch({
      type: actions.SET_OBJECT,
      payload: { objectId: 'foodBowl', status: 'full' },
    });

    const cat = catRef.current;
    if (cat && cat.state.at !== 'foodBowl') {
      cat.walkTo('foodBowl').then(() => {
        handleArrive('foodBowl', { ...state.objects, foodBowl: 'full' });
      }).catch(() => {});
    } else if (cat) {
      handleArrive('foodBowl', { ...state.objects, foodBowl: 'full' });
    }
  }, [dispatch, actions, state.objects, handleArrive]);

  const handleWaterRefillComplete = useCallback(() => {
    setActiveSheet(null);
    setShowWaterLesson(true);
    setIsDrinking(true);

    dispatch({
      type: actions.SET_OBJECT,
      payload: { objectId: 'waterBowl', status: 'full' },
    });

    const cat = catRef.current;
    if (cat && cat.state.at !== 'waterBowl') {
      cat.walkTo('waterBowl').then(() => {
        handleArrive('waterBowl', { ...state.objects, waterBowl: 'full' });
      }).catch(() => {});
    } else if (cat) {
      handleArrive('waterBowl', { ...state.objects, waterBowl: 'full' });
    }
  }, [dispatch, actions, state.objects, handleArrive]);

  const handleWaterLessonContinue = useCallback(() => {
    if (isDrinking) return;
    setShowWaterLesson(false);
    completeCurrentMission('water');
  }, [isDrinking, completeCurrentMission]);

  const handleLitterFirstScoop = useCallback(() => {
    dispatch({
      type: actions.SET_OBJECT,
      payload: { objectId: 'litterTray', status: 'partial' },
    });
  }, [dispatch, actions]);

  const handleLitterMiniGameComplete = useCallback(async () => {
    setActiveSheet(null);
    dispatch({
      type: actions.SET_OBJECT,
      payload: { objectId: 'litterTray', status: 'clean' },
    });

    isBusyRef.current = true;
    setIsBusy(true);

    const cat = catRef.current;
    try {
      if (cat) {
        await cat.walkTo('litterTray');
        await new Promise((resolve) => {
          cat.perform('usingLitter', { ms: 1800 });
          addTimer(resolve, 1800);
        });
        cat.perform('happy', { ms: 1500, bubble: 'hearts' });
      }
    } catch (err) {
      if (err !== 'cancelled') console.error('Litter reaction error:', err);
    } finally {
      isBusyRef.current = false;
      setIsBusy(false);
      setShowLitterLesson(true);
    }
  }, [dispatch, actions, addTimer]);

  const handleLitterLessonContinue = useCallback(() => {
    setShowLitterLesson(false);
    completeCurrentMission('litter');
  }, [completeCurrentMission]);

  // Current prompt text for the bottom bar
  const getPromptText = () => {
    if (currentMission === 'feeding') {
      return fill(CH4.feeding.prompt, state.catName);
    }
    if (currentMission === 'water') {
      return fill(CH4.water.prompt, state.catName);
    }
    if (currentMission === 'litter') {
      return fill(CH4.litter.prompt, state.catName);
    }
    if (currentMission === 'play') {
      const progressStr = (CH4.play.progress || 'Catches: {n}/3').replace('{n}', playCatches);
      return `${fill(CH4.play.prompt, state.catName)} (${progressStr})`;
    }
    return null;
  };

  const targetObjectId =
    currentMission === 'feeding' ? 'foodBowl' :
    currentMission === 'water' ? 'waterBowl' :
    currentMission === 'litter' ? 'litterTray' :
    currentMission === 'play' ? (playCatches < 3 ? 'toy' : (!scratchBonusDone ? 'scratchingPost' : null)) :
    currentMission === 'rest' ? (restPhase === 'prep' ? 'bed' : null) : null;

  return (
    <div
      data-busy={isBusy ? 'true' : 'false'}
      className="flex-1 flex flex-col justify-between p-3.5 space-y-3 select-none w-full max-w-md mx-auto relative"
    >
      <FeedbackToast
        message={toastMessage}
        type={toastType}
        onClose={() => setToastMessage(null)}
      />

      {/* Top Banner: First visit intro */}
      {showIntro && (
        <div className="p-3 text-center bg-white/95 border-2 border-ginger/40 shadow-xs rounded-2xl relative animate-fade-in pointer-events-auto">
          <button
            type="button"
            onClick={dismissIntro}
            aria-label="Dismiss intro"
            className="absolute top-2 right-2 min-w-[36px] min-h-[36px] flex items-center justify-center text-cocoa/50 hover:text-cocoa text-base font-bold rounded-lg hover:bg-cocoa/5 active:scale-95 transition-transform"
          >
            ✕
          </button>
          <p className="text-xs sm:text-sm font-extrabold text-cocoa leading-tight px-4">
            {fill(CH4.intro, state.catName)}
          </p>
        </div>
      )}

      {/* 5-Mission Chips Strip */}
      <MissionStrip
        daily={state.daily || {}}
        currentMission={currentMission}
      />

      {/* Interactive Room */}
      <div className="relative w-full">
        <Room
          objects={state.objects}
          initialPoint="home"
          initialBehavior="idle"
          activeObjectId={targetObjectId}
          objectPositions={currentMission === 'play' && toyPosition ? { toy: toyPosition } : {}}
          dimmed={roomDimmed && currentMission === 'rest'}
          catRef={(c) => {
            catRef.current = c;
            if (!catReady && c) setCatReady(true);
          }}
          catName={state.catName}
          onObjectTap={handleObjectTap}
          onAutoReact={handleAutoReact}
          onArrive={handleArrive}
          onCatTap={handleCatTap}
          className="shadow-md"
        >
          {/* Particle Burst on task completion */}
          <Particles
            type="stars"
            burst={starsBurst > 0 ? 8 : 0}
            behavior={catRef.current?.state?.behavior || 'idle'}
          />
        </Room>
      </div>

      {/* Bottom Area: Mission Instruction, Cards, or Controls */}
      <div className="space-y-3">
        {/* Water Lesson Card */}
        {showWaterLesson && (
          <Card className="p-4 bg-white/95 border-2 border-sky/50 shadow-md space-y-3 animate-fade-in">
            <div className="flex items-center gap-2">
              <span className="text-2xl">💧</span>
              <h3 className="text-sm font-extrabold text-cocoa">
                {CH4.waterModalTitle || 'Fresh Water Routine'}
              </h3>
            </div>
            <p className="text-xs font-semibold text-cocoa/90 leading-relaxed bg-sky/15 p-3 rounded-xl border border-sky/30">
              {CH4.water.lesson}
            </p>
            <Button
              variant="primary"
              disabled={isDrinking}
              onClick={handleWaterLessonContinue}
              className="w-full py-2.5 text-sm font-bold shadow-md"
            >
              {isDrinking ? 'Drinking fresh water…' : UI.continue}
            </Button>
          </Card>
        )}

        {/* Litter Lessons Card */}
        {showLitterLesson && (
          <Card className="p-4 bg-white/95 border-2 border-pink/50 shadow-md space-y-3 animate-fade-in">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🧹</span>
              <h3 className="text-sm font-extrabold text-cocoa">
                {CH4.litterModalTitle || 'Litter Tray Cleaning'}
              </h3>
            </div>
            <div className="space-y-1.5 text-xs font-medium text-cocoa">
              {CH4.litter.lessons.map((lesson, idx) => {
                const isUrgent = idx === 3;
                return (
                  <div
                    key={idx}
                    className={`p-2 rounded-xl flex items-start gap-2 ${
                      isUrgent
                        ? 'bg-pink/30 border-2 border-pink text-cocoa font-bold shadow-xs'
                        : 'bg-cream/60 border border-cocoa/10'
                    }`}
                  >
                    <span className="text-sm">{isUrgent ? '🚨' : '•'}</span>
                    <span className="leading-tight">{lesson}</span>
                  </div>
                );
              })}
            </div>
            <Button
              variant="primary"
              onClick={handleLitterLessonContinue}
              className="w-full py-2.5 text-sm font-bold shadow-md"
            >
              {UI.continue}
            </Button>
          </Card>
        )}

        {/* Play Lessons Summary Card */}
        {currentMission === 'play' && showPlayLessons && (
          <PlayLessonCard
            lessons={CH4.play.lessons}
            scratchOptional={CH4.play.scratchOptional}
            scratchBonusDone={scratchBonusDone}
            onContinue={handlePlayContinue}
          />
        )}

        {/* Rest & Bonding Card */}
        {currentMission === 'rest' && (
          <RestCard
            phase={restPhase}
            catName={state.catName}
            blanketAdded={blanketAdded}
            roomDimmed={roomDimmed}
            onAddBlanket={handleAddBlanket}
            onTurnDownTV={handleTurnDownTV}
            onWakeUp={handleWakeUp}
            petCount={petCount}
            onContinue={handleRestContinue}
          />
        )}

        {/* Regular Single Instruction Line */}
        {!showWaterLesson &&
          !showLitterLesson &&
          !(currentMission === 'play' && showPlayLessons) &&
          currentMission !== 'rest' &&
          currentMission !== 'allDone' && (
            <Card className="p-3 text-center bg-white/90 border-2 border-cocoa/10 shadow-xs">
              <p className="text-xs sm:text-sm font-bold text-cocoa leading-tight">
                {getPromptText()}
              </p>
            </Card>
          )}
      </div>

      {/* Sheets / Mini-game Modals */}
      <FeedingSheet
        isOpen={activeSheet === 'feeding'}
        onClose={() => setActiveSheet(null)}
        catName={state.catName}
        onFeedingPrepared={handleFeedingPrepared}
      />

      <WaterSheet
        isOpen={activeSheet === 'water'}
        onClose={() => setActiveSheet(null)}
        onRefillComplete={handleWaterRefillComplete}
        onShowToast={(msg) => showToast(msg, 'retry')}
      />

      <LitterMiniGame
        isOpen={activeSheet === 'litter'}
        onClose={() => setActiveSheet(null)}
        onFirstScoop={handleLitterFirstScoop}
        onMiniGameComplete={handleLitterMiniGameComplete}
        onShowToast={(msg) => showToast(msg, 'retry')}
      />

      {/* Celebration Modal Overlay when all daily tasks are done */}
      {currentMission === 'allDone' && (
        <CelebrationOverlay
          catName={state.catName}
          onContinue={handleCelebrationContinue}
        />
      )}
    </div>
  );
}
