import React, { useState, useEffect, useRef } from 'react';
import { 
  GameMode, 
  LanguageType, 
  DifficultyLevel, 
  PuzzleChallenge, 
  FighterChallenge, 
  getPuzzleChallenge, 
  getFighterChallenge 
} from '../../data/arcadeChallenges';
import { PuzzleGridCanvas } from './PuzzleGridCanvas';
import { FighterArenaCanvas } from './FighterArenaCanvas';
import { Cyber2DCanvas, Cyber2DLevel } from './Cyber2DCanvas';
import { DataAnalyticsCanvas, AnalyticsEvaluationResult } from './DataAnalyticsCanvas';
import { SystemsLabCanvas, SystemsLabEvaluation } from './SystemsLabCanvas';
import { CYBER_2D_LEVELS } from '../../data/cyber2dLevels';
import { DATA_ANALYTICS_LEVELS, DataAnalyticsLevel } from '../../data/dataAnalyticsLevels';
import { PHASE23_LAB_LEVELS, SystemsLabLevel, SystemsLabTrack } from '../../data/phase23GamesData';
import { AnalyticsTool, evaluateSqlQuery, evaluateExcelFormula, evaluateDaxFormula } from '../../utils/dataQueryEngine';
import { arcadeAudio } from '../../utils/arcadeAudio';
import { executePythonWithBot, transpilePythonFunction } from '../../utils/pythonTranspiler';
import { 
  Gamepad2, 
  Swords, 
  Terminal, 
  Play, 
  RotateCcw, 
  Lightbulb, 
  ChevronDown, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  Flame, 
  Cpu, 
  Volume2, 
  VolumeX, 
  Shuffle, 
  Layers,
  Maximize2,
  Minimize2,
  Database
} from 'lucide-react';

export type ArenaMode =
  | GameMode
  | '2d_arena'
  | '2d_builder'
  | 'data_analytics'
  | 'data_pipeline'
  | 'agentic_ai'
  | 'data_science';

interface InteractiveGameArenaProps {
  onXpGained?: (xp: number) => void;
  initialMode?: ArenaMode;
  lockedMode?: boolean;
}

const LANGUAGES: Array<{ id: LanguageType; name: string; icon: string; badge: string }> = [
  { id: 'javascript', name: 'JavaScript', icon: '⚡', badge: 'ES6+ Logic' },
  { id: 'python', name: 'Python 3', icon: '🐍', badge: 'Data & Alg' },
  { id: 'react', name: 'React / JSX', icon: '⚛️', badge: 'State & UI' },
  { id: 'html_css', name: 'HTML & CSS', icon: '🎨', badge: 'DOM & Layout' },
  { id: 'api_json', name: 'JSON & APIs', icon: '🌐', badge: 'Payloads & Auth' }
];

const DIFFICULTIES: Array<{ id: DifficultyLevel; name: string; color: string }> = [
  { id: 'easy', name: 'Easy', color: 'text-emerald-400 border-emerald-500/30' },
  { id: 'medium', name: 'Medium', color: 'text-amber-400 border-amber-500/30' },
  { id: 'hard', name: 'Hard', color: 'text-rose-400 border-rose-500/30' }
];

const ANALYTICS_TOOLS: Array<{ id: AnalyticsTool; name: string; icon: string; badge: string }> = [
  { id: 'sql', name: 'SQL Queries', icon: '🗄️', badge: 'SELECT / GROUP' },
  { id: 'excel', name: 'Excel Formulas', icon: '📊', badge: 'SUMIFS / XLOOKUP' },
  { id: 'dax', name: 'Power BI DAX', icon: '📈', badge: 'CALCULATE / KPI' }
];

export const InteractiveGameArena: React.FC<InteractiveGameArenaProps> = ({
  onXpGained,
  initialMode = '2d_arena',
  lockedMode = false
}) => {
  // Top Bar Controls State
  const [gameMode, setGameMode] = useState<ArenaMode>(initialMode);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageType>('javascript');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('easy');
  const [roundNumber, setRoundNumber] = useState<number>(0);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [cyber2dFn, setCyber2dFn] = useState<((...args: any[]) => any) | null>(null);
  const [cyber2dRunTrigger, setCyber2dRunTrigger] = useState<number>(0);
  const [selectedAnalyticsTool, setSelectedAnalyticsTool] = useState<AnalyticsTool>('sql');
  const [analyticsEval, setAnalyticsEval] = useState<AnalyticsEvaluationResult>({
    status: 'idle',
    message: 'Write your query or formula and click Run Query.'
  });
  const [systemsEval, setSystemsEval] = useState<SystemsLabEvaluation>({
    status: 'idle',
    results: [],
    message: 'Write your logic and click Run Pipeline.'
  });
  const arenaWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setGameMode(initialMode);
  }, [initialMode]);

  const active2dLevel: Cyber2DLevel = React.useMemo(() => {
    const modeFilter = gameMode === '2d_builder' ? 'build_game' : 'arena_bot';
    const matching = CYBER_2D_LEVELS.filter((l) => l.mode === modeFilter && l.difficulty === selectedDifficulty);
    return matching[roundNumber % matching.length] || CYBER_2D_LEVELS[0];
  }, [gameMode, selectedDifficulty, roundNumber]);

  const activeAnalyticsLevel: DataAnalyticsLevel = React.useMemo(() => {
    const matching = DATA_ANALYTICS_LEVELS.filter(
      (l) => l.tool === selectedAnalyticsTool && l.difficulty === selectedDifficulty
    );
    return matching[roundNumber % matching.length] || DATA_ANALYTICS_LEVELS[0];
  }, [selectedAnalyticsTool, selectedDifficulty, roundNumber]);

  const isSystemsLabMode =
    gameMode === 'data_pipeline' || gameMode === 'agentic_ai' || gameMode === 'data_science';

  const activeSystemsLevel: SystemsLabLevel = React.useMemo(() => {
    const track: SystemsLabTrack =
      gameMode === 'agentic_ai'
        ? 'agentic_ai'
        : gameMode === 'data_science'
        ? 'data_science'
        : 'data_pipeline';
    const matching = PHASE23_LAB_LEVELS.filter(
      (l) => l.track === track && l.difficulty === selectedDifficulty
    );
    return matching[roundNumber % matching.length] || PHASE23_LAB_LEVELS[0];
  }, [gameMode, selectedDifficulty, roundNumber]);

  // Active Challenge Data
  const [puzzleChallenge, setPuzzleChallenge] = useState<PuzzleChallenge>(() => 
    getPuzzleChallenge('javascript', 'easy', 0)
  );
  const [fighterChallenge, setFighterChallenge] = useState<FighterChallenge>(() => 
    getFighterChallenge('javascript', 'easy', 0)
  );

  // Code Editor State - STRICTLY BLANK / STARTER COMMENT ONLY!
  const [userCode, setUserCode] = useState<string>(() => puzzleChallenge.starterComment);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Execution & Evaluation State
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [consoleLogs, setConsoleLogs] = useState<Array<{ type: 'info' | 'success' | 'error'; text: string }>>([]);
  const [puzzleCommandsQueue, setPuzzleCommandsQueue] = useState<string[]>([]);
  const [fighterAttackState, setFighterAttackState] = useState<{
    isAttacking: boolean;
    success: boolean | null;
    damage: number;
  }>({
    isAttacking: false,
    success: null,
    damage: 45
  });

  // Endless streaks
  const [streakCount, setStreakCount] = useState<number>(0);

  const editorRef = useRef<HTMLTextAreaElement>(null);

  // Sync mute & fullscreen state
  useEffect(() => {
    setIsMuted(arcadeAudio.getIsMuted());
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    arcadeAudio.playClick();
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (arenaWrapperRef.current?.requestFullscreen) {
          await arenaWrapperRef.current.requestFullscreen();
        }
      } catch {
        // CSS fixed fullscreen fallback already active
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore
      }
    }
  };

  // Whenever gameMode, selectedLanguage, selectedDifficulty, or roundNumber changes, load new challenge & reset editor
  useEffect(() => {
    setCyber2dFn(null);
    setCyber2dRunTrigger(0);
    setAnalyticsEval({ status: 'idle', message: 'Write your query or formula and click Run Query.' });
    setSystemsEval({ status: 'idle', results: [], message: 'Write your logic and click Run Pipeline.' });
    if (isSystemsLabMode) {
      const tmpl =
        selectedLanguage === 'python'
          ? activeSystemsLevel.starterCode.python
          : activeSystemsLevel.starterCode.javascript;
      setUserCode(tmpl);
    } else if (gameMode === 'data_analytics') {
      setUserCode(activeAnalyticsLevel.starterCode);
    } else if (gameMode === '2d_arena' || gameMode === '2d_builder') {
      const codeTemplate =
        selectedLanguage === 'python'
          ? active2dLevel.starterCode.python
          : active2dLevel.starterCode.javascript;
      setUserCode(codeTemplate);
    } else if (gameMode === 'puzzle') {
      const challenge = getPuzzleChallenge(selectedLanguage, selectedDifficulty, roundNumber);
      setPuzzleChallenge(challenge);
      setUserCode(challenge.starterComment);
    } else {
      const challenge = getFighterChallenge(selectedLanguage, selectedDifficulty, roundNumber);
      setFighterChallenge(challenge);
      setUserCode(challenge.starterComment);
    }
    setShowHint(false);
    setConsoleLogs([
      { type: 'info', text: `Loaded ${gameMode.replace('_', ' ').toUpperCase()} (${selectedDifficulty.toUpperCase()}). Write your solution below.` }
    ]);
    setPuzzleCommandsQueue([]);
    setFighterAttackState({ isAttacking: false, success: null, damage: 45 });
  }, [gameMode, selectedLanguage, selectedDifficulty, selectedAnalyticsTool, roundNumber, active2dLevel, activeAnalyticsLevel, activeSystemsLevel, isSystemsLabMode]);

  // Handle Mode Toggle
  const handleModeChange = (mode: ArenaMode) => {
    arcadeAudio.playClick();
    setGameMode(mode);
    setRoundNumber(0);
  };

  // Handle Language Change
  const handleLanguageChange = (lang: LanguageType) => {
    arcadeAudio.playClick();
    setSelectedLanguage(lang);
    setIsLangDropdownOpen(false);
    setRoundNumber(0);
  };

  // Handle Difficulty Change
  const handleDifficultyChange = (diff: DifficultyLevel) => {
    arcadeAudio.playClick();
    setSelectedDifficulty(diff);
    setRoundNumber(0);
  };

  // Endless Mode: Load Next Challenge
  const handleNextChallenge = () => {
    arcadeAudio.playClick();
    setRoundNumber((prev) => prev + 1);
  };

  // Mute Audio Toggle
  const handleToggleMute = () => {
    const muted = arcadeAudio.toggleMute();
    setIsMuted(muted);
  };

  // Reset Editor to Blank
  const handleResetEditor = () => {
    arcadeAudio.playClick();
    if (isSystemsLabMode) {
      setUserCode(selectedLanguage === 'python' ? activeSystemsLevel.starterCode.python : activeSystemsLevel.starterCode.javascript);
      setSystemsEval({ status: 'idle', results: [], message: 'Reset to starter pipeline.' });
    } else if (gameMode === 'data_analytics') {
      setUserCode(activeAnalyticsLevel.starterCode);
      setAnalyticsEval({ status: 'idle', message: 'Reset to starter formula/query.' });
    } else if (gameMode === '2d_arena' || gameMode === '2d_builder') {
      setUserCode(selectedLanguage === 'python' ? active2dLevel.starterCode.python : active2dLevel.starterCode.javascript);
      setCyber2dFn(null);
      setCyber2dRunTrigger(0);
    } else {
      const comment = gameMode === 'puzzle' ? puzzleChallenge.starterComment : fighterChallenge.starterComment;
      setUserCode(comment);
    }
    setConsoleLogs([{ type: 'info', text: 'Code editor reset to starter state.' }]);
  };

  // Evaluate Phase 2 & 3 Systems/AI/Data Science Lab
  const evaluateSystemsLabCode = (code: string) => {
    try {
      const lvl = activeSystemsLevel;
      const fnName = selectedLanguage === 'python' ? lvl.targetFn.python : lvl.targetFn.javascript;
      let userFn: (...args: any[]) => any;

      if (selectedLanguage === 'python') {
        userFn = transpilePythonFunction(code, fnName);
      } else {
        const runner = new Function(`
          "use strict";
          ${code};
          if (typeof ${fnName} === 'function') return ${fnName};
          throw new Error("Expected function '${fnName}(...)' to be defined.");
        `);
        userFn = runner();
      }

      const results = lvl.testCases.map((tc) => {
        let actual: any = null;
        let passed = false;
        try {
          actual = userFn(structuredClone(tc.input));
          passed = JSON.stringify(actual) === JSON.stringify(tc.expected);
        } catch (err: any) {
          actual = `Error: ${err.message}`;
        }
        return { label: tc.label, passed, actual, expected: tc.expected };
      });

      const allPassed = results.every((r) => r.passed);
      setSystemsEval({
        status: allPassed ? 'passed' : 'failed',
        results,
        message: allPassed
          ? `All ${results.length} pipeline assertions passed!`
          : 'One or more assertions failed. Review trace on the right.'
      });
      setIsEvaluating(false);

      if (allPassed) {
        arcadeAudio.playLevelUp();
        setStreakCount((prev) => prev + 1);
        const xp = selectedDifficulty === 'hard' ? 350 : selectedDifficulty === 'medium' ? 220 : 120;
        onXpGained?.(xp);
        setConsoleLogs([{ type: 'success', text: `★ ALL NODES VERIFIED! (+${xp} XP)` }]);
      } else {
        arcadeAudio.playError();
        setStreakCount(0);
        setConsoleLogs([{ type: 'error', text: '✗ Assertion mismatch. Check Execution Trace on the right.' }]);
      }
    } catch (err: any) {
      arcadeAudio.playError();
      setIsEvaluating(false);
      setStreakCount(0);
      setSystemsEval({ status: 'failed', results: [], message: err.message });
      setConsoleLogs([{ type: 'error', text: `Compilation Error: ${err.message}` }]);
    }
  };

  // Evaluate SQL, Excel, or Power BI DAX
  const evaluateDataAnalyticsCode = (rawInput: string) => {
    try {
      const lvl = activeAnalyticsLevel;
      let passed = false;
      let evalState: AnalyticsEvaluationResult;

      if (lvl.tool === 'sql') {
        const res = evaluateSqlQuery(rawInput, lvl.table);
        const expected = lvl.expectedRows || [];
        passed = JSON.stringify(res.rows) === JSON.stringify(expected);
        evalState = {
          status: passed ? 'passed' : 'failed',
          tableResult: res,
          message: passed
            ? `Query matched all ${expected.length} expected rows!`
            : `Returned ${res.rows.length} rows, expected ${expected.length} exact rows.`
        };
      } else if (lvl.tool === 'excel') {
        const val = evaluateExcelFormula(rawInput, lvl.table);
        passed = String(val).toLowerCase() === String(lvl.expectedValue).toLowerCase() || Number(val) === Number(lvl.expectedValue);
        evalState = {
          status: passed ? 'passed' : 'failed',
          scalarResult: val,
          message: passed
            ? `Formula output ${val} matches expected target!`
            : `Got ${val}, expected ${lvl.expectedValue}.`
        };
      } else {
        const val = evaluateDaxFormula(rawInput, lvl.table);
        passed = Math.abs(Number(val) - Number(lvl.expectedValue)) < 0.001;
        evalState = {
          status: passed ? 'passed' : 'failed',
          scalarResult: val,
          message: passed
            ? `DAX Measure ${val} matches expected KPI!`
            : `Got ${val}, expected ${lvl.expectedValue}.`
        };
      }

      setAnalyticsEval(evalState);
      setIsEvaluating(false);

      if (passed) {
        arcadeAudio.playLevelUp();
        setStreakCount((prev) => prev + 1);
        const xp = selectedDifficulty === 'hard' ? 350 : selectedDifficulty === 'medium' ? 220 : 120;
        onXpGained?.(xp);
        setConsoleLogs([
          { type: 'success', text: `★ ${evalState.message} (+${xp} XP)` }
        ]);
      } else {
        arcadeAudio.playError();
        setStreakCount(0);
        setConsoleLogs([
          { type: 'error', text: `✗ ${evalState.message}` }
        ]);
      }
    } catch (err: any) {
      arcadeAudio.playError();
      setIsEvaluating(false);
      setStreakCount(0);
      setAnalyticsEval({ status: 'failed', message: err.message });
      setConsoleLogs([{ type: 'error', text: `Syntax Error: ${err.message}` }]);
    }
  };

  // Evaluate 2D Real-Coding Canvas Function (onTick / onFrame)
  const evaluate2DCanvasCode = (code: string) => {
    try {
      const targetFnName = gameMode === '2d_builder'
        ? (selectedLanguage === 'python' ? 'on_frame' : 'onFrame')
        : (selectedLanguage === 'python' ? 'on_tick' : 'onTick');

      let compiledFn: (...args: any[]) => any;
      if (selectedLanguage === 'python') {
        compiledFn = transpilePythonFunction(code, targetFnName);
      } else {
        const factory = new Function(`
          "use strict";
          ${code};
          if (typeof ${targetFnName} === 'function') return ${targetFnName};
          throw new Error("Expected function '${targetFnName}(...)' to be defined.");
        `);
        compiledFn = factory();
      }

      setCyber2dFn(() => compiledFn);
      setCyber2dRunTrigger((n) => n + 1);
      setIsEvaluating(false);
      setConsoleLogs([
        { type: 'success', text: `Compiled ${targetFnName}() cleanly! 2D simulation running live.` },
        ...(gameMode === '2d_builder'
          ? [{ type: 'info' as const, text: 'Use WASD / Arrow Keys (or on-screen D-Pad) to play your 2D game!' }]
          : [])
      ]);
    } catch (err: any) {
      arcadeAudio.playError();
      setIsEvaluating(false);
      setConsoleLogs([
        { type: 'error', text: `Compilation Error: ${err.message}` }
      ]);
    }
  };

  // -------------------------------------------------------------
  // STRICT CODE EVALUATION ENGINE
  // -------------------------------------------------------------
  const handleRunCode = () => {
    arcadeAudio.playClick();
    setIsEvaluating(true);
    setConsoleLogs([{ type: 'info', text: 'Compiling and analyzing syntax...' }]);

    // 1. Strict Validation: Disallow empty code or comment-only code
    const cleanCode = userCode
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0 && !line.startsWith('//') && !line.startsWith('#') && !line.startsWith('--') && !line.startsWith('/*'))
      .join('\n');

    if (!cleanCode || cleanCode.trim().length === 0) {
      setTimeout(() => {
        arcadeAudio.playError();
        setIsEvaluating(false);
        setConsoleLogs([
          { type: 'error', text: 'Syntax Error: Code editor is empty!' },
          { type: 'error', text: 'You must type your own solution code before running.' }
        ]);
        if (gameMode === 'fighter') {
          // Trigger boss counter attack on empty code!
          setFighterAttackState({ isAttacking: true, success: false, damage: 25 });
        }
      }, 250);
      return;
    }

    if (isSystemsLabMode) {
      evaluateSystemsLabCode(cleanCode);
    } else if (gameMode === 'data_analytics') {
      evaluateDataAnalyticsCode(cleanCode);
    } else if (gameMode === '2d_arena' || gameMode === '2d_builder') {
      evaluate2DCanvasCode(cleanCode);
    } else if (gameMode === 'puzzle') {
      evaluatePuzzleCode(cleanCode);
    } else {
      evaluateFighterCode(cleanCode);
    }
  };

  // Evaluate Puzzle Navigation Code
  const evaluatePuzzleCode = (code: string) => {
    try {
      const generatedCommands: string[] = [];

      // Create a virtual bot interface
      const mockBot = {
        right: (steps = 1) => {
          for (let i = 0; i < (Number(steps) || 1); i++) generatedCommands.push('right');
        },
        left: (steps = 1) => {
          for (let i = 0; i < (Number(steps) || 1); i++) generatedCommands.push('left');
        },
        up: (steps = 1) => {
          for (let i = 0; i < (Number(steps) || 1); i++) generatedCommands.push('up');
        },
        down: (steps = 1) => {
          for (let i = 0; i < (Number(steps) || 1); i++) generatedCommands.push('down');
        },
        collectKey: () => generatedCommands.push('collect'),
        collect_key: () => generatedCommands.push('collect')
      };

      // Support real Python syntax or JS execution
      if (selectedLanguage === 'python') {
        const normalized = code
          .replace(/bot\.move_right\((.*?)\)/g, 'bot.right($1)')
          .replace(/bot\.move_left\((.*?)\)/g, 'bot.left($1)')
          .replace(/bot\.move_up\((.*?)\)/g, 'bot.up($1)')
          .replace(/bot\.move_down\((.*?)\)/g, 'bot.down($1)');
        executePythonWithBot(normalized, mockBot);
      } else {
        // Safe JS Function Evaluation
        const runner = new Function('bot', `
          "use strict";
          try {
            ${code}
          } catch (err) {
            throw err;
          }
        `);
        runner(mockBot);
      }

      if (generatedCommands.length === 0) {
        throw new Error('Code executed successfully but emitted 0 bot movement commands. Make sure you call bot.right(), bot.down(), etc.');
      }

      setConsoleLogs([
        { type: 'info', text: `Compiled successfully. Generated ${generatedCommands.length} navigation steps.` },
        { type: 'info', text: `Command Sequence: [${generatedCommands.join(' -> ')}]` }
      ]);

      // Feed to PuzzleGridCanvas
      setPuzzleCommandsQueue(generatedCommands);
      setIsEvaluating(false);

    } catch (err: any) {
      arcadeAudio.playError();
      setIsEvaluating(false);
      setConsoleLogs([
        { type: 'error', text: `Execution Exception: ${err.message || 'Syntax Error'}` },
        { type: 'error', text: 'Bot execution aborted. Check syntax guide above.' }
      ]);
    }
  };

  // Evaluate Fighter Combat Code against Test Cases
  const evaluateFighterCode = (code: string) => {
    try {
      const challenge = fighterChallenge;
      let userFn: any;

      if (selectedLanguage === 'python') {
        userFn = transpilePythonFunction(code, challenge.targetFunction);
      } else {
        // JavaScript / React / API
        const fnName = challenge.targetFunction;
        // Wrap user code and return the function
        const runner = new Function(`
          "use strict";
          ${code};
          if (typeof ${fnName} !== 'undefined') return ${fnName};
          if (typeof solution !== 'undefined') return solution;
          throw new Error("Target function '${fnName}' was not defined. Make sure you write 'function ${fnName}(...)'");
        `);
        userFn = runner();
      }

      // Run each test case strictly
      let allPassed = true;
      const logs: Array<{ type: 'info' | 'success' | 'error'; text: string }> = [];

      for (let i = 0; i < challenge.testCases.length; i++) {
        const tc = challenge.testCases[i];
        let actual: any;

        try {
          if (Array.isArray(tc.input)) {
            actual = userFn(...tc.input);
          } else {
            actual = userFn(tc.input);
          }
        } catch (execErr: any) {
          throw new Error(`Runtime Exception on Test Case ${i + 1}: ${execErr.message}`);
        }

        const isMatch = JSON.stringify(actual) === JSON.stringify(tc.expected);

        if (isMatch) {
          logs.push({
            type: 'success',
            text: `✓ Test ${i + 1} Passed: input ${tc.displayInput} -> ${tc.displayExpected}`
          });
        } else {
          allPassed = false;
          logs.push({
            type: 'error',
            text: `✗ Test ${i + 1} Failed: input ${tc.displayInput} expected ${tc.displayExpected}, but received ${JSON.stringify(actual)}`
          });
          break; // Stop on first failure
        }
      }

      setIsEvaluating(false);

      if (allPassed) {
        logs.push({
          type: 'success',
          text: `CRITICAL HIT! All ${challenge.testCases.length} test cases passed. Attack executed!`
        });
        setConsoleLogs(logs);
        // Trigger Player Strike
        setFighterAttackState({
          isAttacking: true,
          success: true,
          damage: challenge.damage
        });
      } else {
        logs.push({
          type: 'error',
          text: 'ATTACK MISSED! Boss counter-attack triggered!'
        });
        setConsoleLogs(logs);
        // Trigger Boss Counter Strike
        setFighterAttackState({
          isAttacking: true,
          success: false,
          damage: 25
        });
      }

    } catch (err: any) {
      arcadeAudio.playError();
      setIsEvaluating(false);
      setConsoleLogs([
        { type: 'error', text: `Evaluation Error: ${err.message}` },
        { type: 'error', text: 'Fighter attack misfired! Boss counters for 25 HP!' }
      ]);
      setFighterAttackState({
        isAttacking: true,
        success: false,
        damage: 25
      });
    }
  };

  // Callback from PuzzleGridCanvas
  const handlePuzzleComplete = (success: boolean, message: string) => {
    if (success) {
      setStreakCount((prev) => prev + 1);
      const earnedXp = selectedDifficulty === 'easy' ? 100 : selectedDifficulty === 'medium' ? 250 : 500;
      onXpGained?.(earnedXp);
      setConsoleLogs((prev) => [
        ...prev,
        { type: 'success', text: `★ VICTORY! ${message} (+${earnedXp} XP)` },
        { type: 'info', text: 'Click "Next Challenge" to load a new endless procedural matrix.' }
      ]);
    } else {
      setStreakCount(0);
      setConsoleLogs((prev) => [
        ...prev,
        { type: 'error', text: `✗ FAILURE: ${message}` }
      ]);
    }
  };

  // Callback from FighterArenaCanvas
  const handleFightResult = (victory: boolean) => {
    if (victory) {
      setStreakCount((prev) => prev + 1);
      const earnedXp = selectedDifficulty === 'easy' ? 150 : selectedDifficulty === 'medium' ? 300 : 600;
      onXpGained?.(earnedXp);
      setConsoleLogs((prev) => [
        ...prev,
        { type: 'success', text: `🏆 BOSS DEFEATED! Victory claimed! (+${earnedXp} XP)` },
        { type: 'info', text: 'Challenger neutralized. Spawn next opponent below!' }
      ]);
    } else {
      setStreakCount(0);
      setConsoleLogs((prev) => [
        ...prev,
        { type: 'error', text: 'DEFEAT: Your cyber-fighter sustained lethal damage. Review code and retry.' }
      ]);
    }
  };

  const currentChallengeTitle =
    isSystemsLabMode
      ? activeSystemsLevel.title
      : gameMode === 'data_analytics'
      ? activeAnalyticsLevel.title
      : gameMode === '2d_arena' || gameMode === '2d_builder'
      ? active2dLevel.title
      : gameMode === 'puzzle'
      ? puzzleChallenge.title
      : fighterChallenge.title;
  const currentInstructions =
    isSystemsLabMode
      ? `${activeSystemsLevel.scenario} ${activeSystemsLevel.task}`
      : gameMode === 'data_analytics'
      ? `${activeAnalyticsLevel.scenario} ${activeAnalyticsLevel.task}`
      : gameMode === '2d_arena' || gameMode === '2d_builder'
      ? active2dLevel.instructions
      : gameMode === 'puzzle'
      ? puzzleChallenge.instructions
      : fighterChallenge.story;
  const currentSyntax =
    isSystemsLabMode
      ? activeSystemsLevel.syntaxGuide
      : gameMode === 'data_analytics'
      ? activeAnalyticsLevel.syntaxGuide
      : gameMode === '2d_arena' || gameMode === '2d_builder'
      ? active2dLevel.apiGuide
      : gameMode === 'puzzle'
      ? puzzleChallenge.syntaxGuide
      : `Task: ${fighterChallenge.task}`;
  const currentHint =
    isSystemsLabMode
      ? activeSystemsLevel.hint
      : gameMode === 'data_analytics'
      ? activeAnalyticsLevel.hint
      : gameMode === '2d_arena' || gameMode === '2d_builder'
      ? active2dLevel.hint
      : gameMode === 'puzzle'
      ? puzzleChallenge.hint
      : fighterChallenge.hint;

  return (
    <div
      ref={arenaWrapperRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-[100] bg-[#070709] p-3 sm:p-5 overflow-y-auto flex flex-col gap-4'
          : 'w-full space-y-6'
      }
    >
      {/* ================= TOP CONTROL BAR ================= */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-surface-1 border border-brand-border/80 shadow-2xl flex flex-col xl:flex-row items-center justify-between gap-3">
        {/* Left: Mode Switcher & Endless Next Button */}
        <div className="flex flex-wrap items-center gap-2.5 w-full xl:w-auto">
          {/* Game Mode Switcher (hidden when opened on a dedicated individual game page) */}
          {!lockedMode && (
          <div className="flex flex-wrap p-1 rounded-xl bg-surface-2 border border-brand-border/70 font-mono text-xs gap-1">
            <button
              onClick={() => handleModeChange('2d_arena')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                gameMode === '2d_arena'
                  ? 'bg-accent text-black shadow-[0_0_12px_rgba(250,204,21,0.4)]'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              <Cpu size={14} />
              <span>2D Cyber Arena</span>
            </button>
            <button
              onClick={() => handleModeChange('2d_builder')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                gameMode === '2d_builder'
                  ? 'bg-cyan-400 text-black shadow-[0_0_12px_rgba(34,211,238,0.4)]'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              <Sparkles size={14} />
              <span>Code Your 2D Game</span>
            </button>
            <button
              onClick={() => handleModeChange('data_analytics')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                gameMode === 'data_analytics'
                  ? 'bg-indigo-400 text-black shadow-[0_0_12px_rgba(129,140,248,0.45)]'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              <Database size={14} />
              <span>Data Analytics</span>
            </button>
            <button
              onClick={() => handleModeChange('puzzle')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                gameMode === 'puzzle'
                  ? 'bg-emerald-400 text-black shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              <Gamepad2 size={14} />
              <span>Puzzle Grid</span>
            </button>
            <button
              onClick={() => handleModeChange('fighter')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                gameMode === 'fighter'
                  ? 'bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.5)]'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              <Swords size={14} />
              <span>1v1 Boss</span>
            </button>
          </div>
          )}

          {/* Endless "Next Challenge" Button */}
          <button
            onClick={handleNextChallenge}
            className="px-3 py-1.5 rounded-xl bg-surface-2 hover:bg-surface-3 border border-brand-border hover:border-accent text-white font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-md group"
            title="Load Next Level"
          >
            <Shuffle size={13} className="text-accent group-hover:rotate-180 transition-transform duration-500" />
            <span>Next</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-brand-muted">
              #{roundNumber + 1}
            </span>
          </button>

          {/* Fullscreen Toggle Button */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className={`px-3 py-1.5 rounded-xl border font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-md ${
              isFullscreen
                ? 'bg-accent text-black border-accent'
                : 'bg-surface-2 hover:bg-surface-3 border-brand-border hover:border-accent text-white'
            }`}
            title={isFullscreen ? 'Exit Fullscreen (Esc)' : 'Play in Fullscreen'}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
          </button>
        </div>

        {/* Right: Language Dropdown, Difficulty Selector & Audio Toggle */}
        <div className="flex flex-wrap items-center justify-end gap-3 w-full lg:w-auto">
          {/* Language / Tool Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="px-3.5 py-2 rounded-xl bg-surface-2 border border-brand-border/80 hover:border-accent text-white font-mono text-xs font-bold flex items-center gap-2.5 transition-colors shadow-md min-w-[170px] justify-between"
            >
              <div className="flex items-center gap-2">
                {gameMode === 'data_analytics' ? (
                  <>
                    <span>{ANALYTICS_TOOLS.find(t => t.id === selectedAnalyticsTool)?.icon}</span>
                    <span>{ANALYTICS_TOOLS.find(t => t.id === selectedAnalyticsTool)?.name}</span>
                  </>
                ) : (
                  <>
                    <span>{LANGUAGES.find(l => l.id === selectedLanguage)?.icon}</span>
                    <span>{LANGUAGES.find(l => l.id === selectedLanguage)?.name}</span>
                  </>
                )}
              </div>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 text-brand-muted ${
                  isLangDropdownOpen ? 'rotate-180 text-accent' : ''
                }`}
              />
            </button>

            {isLangDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 rounded-xl bg-surface-2/95 border border-brand-border shadow-2xl backdrop-blur-xl z-30 p-1.5 space-y-1 font-mono text-xs animate-fade-in">
                {gameMode === 'data_analytics'
                  ? ANALYTICS_TOOLS.map((tool) => (
                      <button
                        key={tool.id}
                        onClick={() => {
                          arcadeAudio.playClick();
                          setSelectedAnalyticsTool(tool.id);
                          setIsLangDropdownOpen(false);
                          setRoundNumber(0);
                        }}
                        className={`w-full p-2.5 rounded-lg flex items-center justify-between transition-colors ${
                          selectedAnalyticsTool === tool.id
                            ? 'bg-accent text-black font-bold'
                            : 'hover:bg-surface-3 text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{tool.icon}</span>
                          <span>{tool.name}</span>
                        </div>
                        <span className="text-[9px] opacity-75">{tool.badge}</span>
                      </button>
                    ))
                  : LANGUAGES.map((lang) => (
                      <button
                        key={lang.id}
                        onClick={() => handleLanguageChange(lang.id)}
                        className={`w-full p-2.5 rounded-lg flex items-center justify-between transition-colors ${
                          selectedLanguage === lang.id
                            ? 'bg-accent text-black font-bold'
                            : 'hover:bg-surface-3 text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{lang.icon}</span>
                          <span>{lang.name}</span>
                        </div>
                        <span className="text-[9px] opacity-75">{lang.badge}</span>
                      </button>
                    ))}
              </div>
            )}
          </div>

          {/* Difficulty Selector */}
          <div className="flex p-1 rounded-xl bg-surface-2 border border-brand-border/70 font-mono text-xs">
            {DIFFICULTIES.map((diff) => (
              <button
                key={diff.id}
                onClick={() => handleDifficultyChange(diff.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedDifficulty === diff.id
                    ? 'bg-white/10 text-white shadow-sm'
                    : 'text-brand-muted hover:text-white'
                }`}
              >
                <span className={selectedDifficulty === diff.id ? diff.color.split(' ')[0] : ''}>
                  {diff.name}
                </span>
              </button>
            ))}
          </div>

          {/* Mute Button */}
          <button
            onClick={handleToggleMute}
            className={`p-2 rounded-xl border transition-colors ${
              isMuted 
                ? 'bg-rose-950/40 border-rose-500/50 text-rose-400' 
                : 'bg-surface-2 border-brand-border text-brand-muted hover:text-white'
            }`}
            title={isMuted ? 'Unmute Game Audio' : 'Mute Game Audio'}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </div>
      </div>

      {/* ================= MAIN SPLIT ARENA ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT PANEL: Task Instructions + Blank Code Editor + Verification Terminal (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col min-h-[580px] bg-surface-1 rounded-2xl border border-brand-border/80 shadow-2xl overflow-hidden font-mono">
          {/* Top Panel: Task Description & Mission Instructions */}
          <div className="p-4 sm:p-5 border-b border-brand-border/70 bg-surface-2/40">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 truncate">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                  selectedDifficulty === 'easy' 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                    : selectedDifficulty === 'medium'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}>
                  {selectedDifficulty}
                </span>
                <h3 className="text-white text-sm sm:text-base font-bold truncate">
                  {currentChallengeTitle}
                </h3>
              </div>

              {/* Hint Toggle */}
              <button
                onClick={() => {
                  arcadeAudio.playClick();
                  setShowHint(!showHint);
                }}
                className={`text-xs px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition-colors ${
                  showHint 
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                    : 'bg-surface-3 text-brand-muted hover:text-white border-brand-border'
                }`}
              >
                <Lightbulb size={13} className={showHint ? 'text-amber-400 fill-amber-400' : ''} />
                <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
              </button>
            </div>

            {/* Mission Task */}
            <p className="text-xs text-brand-secondary leading-relaxed mb-2.5">
              {currentInstructions}
            </p>

            {/* Syntax Guidance */}
            <div className="p-2.5 rounded-xl bg-black/40 border border-brand-border/60 text-[11px] text-cyan-300">
              <span className="font-bold text-zinc-400 uppercase tracking-wider block text-[9px] mb-1">
                SYNTAX SPECIFICATION:
              </span>
              <code>{currentSyntax}</code>
            </div>

            {/* Tactical Hint Dropdown */}
            {showHint && (
              <div className="mt-2.5 p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200 animate-fade-in flex items-start gap-2">
                <Lightbulb size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <span className="font-bold uppercase text-[10px] block mb-0.5">TACTICAL HINT:</span>
                  {currentHint}
                </div>
              </div>
            )}
          </div>

          {/* Code Editor Window Header */}
          <div className="px-4 py-2.5 bg-black/60 border-b border-brand-border/60 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
              </div>
              <span className="text-brand-muted text-[11px]">
                {selectedLanguage}.{selectedLanguage === 'python' ? 'py' : selectedLanguage === 'html_css' ? 'css' : 'js'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-brand-muted uppercase">
                {userCode.split('\n').length} LINES
              </span>
              <button
                onClick={handleResetEditor}
                className="p-1 rounded bg-surface-2 hover:bg-surface-3 text-brand-muted hover:text-white transition-colors"
                title="Reset to Blank"
              >
                <RotateCcw size={12} />
              </button>
            </div>
          </div>

          {/* Interactive Code Editor (STRICTLY BLANK BY DEFAULT) */}
          <div className="relative flex-1 flex bg-[#0c0d12]">
            {/* Line numbers gutter */}
            <div className="w-10 py-3 bg-[#08090d] border-r border-brand-border/40 text-right pr-2 text-zinc-600 text-xs select-none font-mono">
              {userCode.split('\n').map((_, i) => (
                <div key={i} className="leading-6">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Editable code area */}
            <textarea
              ref={editorRef}
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              placeholder="// Write your code logic from scratch here..."
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              data-lenis-prevent="true"
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 p-3 bg-transparent text-emerald-400 font-mono text-xs sm:text-sm leading-6 resize-none focus:outline-none selection:bg-accent/20 selection:text-white overflow-y-auto"
            />
          </div>

          {/* Test Case Verification & Console Output */}
          <div className="border-t border-brand-border/70 bg-black/90 p-3 max-h-40 overflow-y-auto font-mono text-xs">
            <div className="flex items-center justify-between text-[10px] text-brand-muted uppercase mb-1.5 pb-1 border-b border-brand-border/40">
              <span className="flex items-center gap-1.5">
                <Terminal size={12} className="text-cyan-400" />
                EXECUTION TERMINAL & ASSERTIONS
              </span>
              <span>{consoleLogs.length} LOGS</span>
            </div>

            <div className="space-y-1">
              {consoleLogs.map((log, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-start gap-1.5 text-[11px] leading-relaxed ${
                    log.type === 'error' 
                      ? 'text-red-400' 
                      : log.type === 'success' 
                      ? 'text-emerald-400 font-bold' 
                      : 'text-zinc-400'
                  }`}
                >
                  <span className="opacity-50 select-none">&gt;</span>
                  <span>{log.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Action Bar: Run / Execute Attack Button */}
          <div className="p-3 bg-surface-1 border-t border-brand-border/70 flex items-center justify-between">
            <div className="text-[11px] text-brand-muted flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Sandbox ready</span>
              {streakCount > 0 && (
                <span className="text-accent font-bold ml-2">
                  🔥 {streakCount} Win Streak!
                </span>
              )}
            </div>

            <button
              onClick={handleRunCode}
              disabled={isEvaluating}
              className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg ${
                gameMode === 'fighter'
                  ? 'bg-rose-500 text-white hover:scale-105 shadow-[0_0_20px_rgba(244,63,94,0.5)]'
                  : 'bg-accent text-black hover:scale-105 shadow-[0_0_20px_rgba(250,204,21,0.4)]'
              }`}
            >
              {isEvaluating ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span>Evaluating...</span>
                </>
              ) : gameMode === 'data_analytics' ? (
                <>
                  <Play size={14} className="fill-current" />
                  <span>Run Query</span>
                </>
              ) : gameMode === '2d_arena' || gameMode === '2d_builder' ? (
                <>
                  <Play size={14} className="fill-current" />
                  <span>Run &amp; Play 2D</span>
                </>
              ) : gameMode === 'puzzle' ? (
                <>
                  <Play size={14} className="fill-current" />
                  <span>Run Code</span>
                </>
              ) : (
                <>
                  <Swords size={14} />
                  <span>Execute Attack</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: Interactive Canvas (SystemsLab / Data Analytics / 2D Cyber Arena / Builder / Puzzle / Fighter) (5 Columns) */}
        <div className={`lg:col-span-5 flex flex-col shadow-2xl ${isFullscreen ? 'min-h-[65vh]' : 'min-h-[580px]'}`}>
          {isSystemsLabMode ? (
            <SystemsLabCanvas level={activeSystemsLevel} evaluation={systemsEval} />
          ) : gameMode === 'data_analytics' ? (
            <DataAnalyticsCanvas level={activeAnalyticsLevel} evaluation={analyticsEval} />
          ) : gameMode === '2d_arena' || gameMode === '2d_builder' ? (
            <Cyber2DCanvas
              level={active2dLevel}
              userCodeFn={cyber2dFn}
              runTrigger={cyber2dRunTrigger}
              isFullscreen={isFullscreen}
              onWin={(xp, summary) => {
                setStreakCount((prev) => prev + 1);
                onXpGained?.(xp);
                setConsoleLogs((prev) => [
                  ...prev,
                  { type: 'success', text: `★ VICTORY! ${summary} (+${xp} XP)` }
                ]);
              }}
              onFail={(reason) => {
                setStreakCount(0);
                setConsoleLogs((prev) => [
                  ...prev,
                  { type: 'error', text: `✗ ${reason}` }
                ]);
              }}
            />
          ) : gameMode === 'puzzle' ? (
            <PuzzleGridCanvas
              layout={puzzleChallenge.layout}
              isExecuting={puzzleCommandsQueue.length > 0}
              commandsQueue={puzzleCommandsQueue}
              onExecutionComplete={handlePuzzleComplete}
              onReset={() => setPuzzleCommandsQueue([])}
            />
          ) : (
            <FighterArenaCanvas
              challenge={fighterChallenge}
              isAttacking={fighterAttackState.isAttacking}
              attackSuccess={fighterAttackState.success}
              attackDamage={fighterAttackState.damage}
              onFightResult={handleFightResult}
              onNextBoss={handleNextChallenge}
            />
          )}
        </div>
      </div>
    </div>
  );
};
