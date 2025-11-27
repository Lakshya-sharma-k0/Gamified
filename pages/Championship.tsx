import React, { useState } from 'react';
import { Button } from '../components/Button';
import { simulateCodeExecution, getRobotFeedback } from '../services/geminiService';
import { Language } from '../types';

interface ChampionshipProps {
  onWin: () => void;
  onBack: () => void;
  setRobotState: (state: any) => void;
}

export const Championship: React.FC<ChampionshipProps> = ({ onWin, onBack, setRobotState }) => {
  const [code, setCode] = useState('# Write a loop that prints numbers 0 to 4\n');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [won, setWon] = useState(false);

  // Hardcoded Challenge
  const challenge = {
    title: "The Infinite Loop Crisis",
    description: "The mainframe is stuck! Write a Python loop that prints numbers from 0 to 4 to reset the counter.",
    criteria: "Code must use a loop to print 0, 1, 2, 3, 4 on separate lines.",
    language: Language.PYTHON
  };

  const handleRun = async () => {
    setIsRunning(true);
    setRobotState({ emotion: 'excited', message: "Go go go! The clock is ticking!", isVisible: true });
    
    try {
      const execResult = await simulateCodeExecution(code, challenge.language);
      setOutput(execResult);

      const feedback = await getRobotFeedback(code, challenge.language, challenge.criteria);
      
      if (feedback.emotion === 'happy' || feedback.emotion === 'excited') {
        setWon(true);
        setRobotState({ emotion: 'excited', message: "CHAMPION! You saved the mainframe!", isVisible: true });
      } else {
         setRobotState({ emotion: 'confused', message: feedback.text, isVisible: true });
      }
    } catch (e) {
      setOutput('Error executing code.');
    } finally {
      setIsRunning(false);
    }
  };

  if (won) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-6xl mb-6">🏆</h1>
        <h2 className="text-4xl font-black text-yellow-400 mb-4">VICTORY!</h2>
        <p className="text-xl text-slate-300 mb-8">You have claimed the Championship Trophy!</p>
        <Button onClick={onWin} size="lg" variant="success">Claim Trophy & Return</Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <Button variant="secondary" onClick={onBack}>Exit Arena</Button>
        <div className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg border border-red-500/50 font-bold animate-pulse">
          LIVE CHAMPIONSHIP ROUND
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
        <div className="bg-slate-800 rounded-3xl p-8 border-2 border-slate-700">
           <h2 className="text-3xl font-black text-white mb-4">{challenge.title}</h2>
           <p className="text-lg text-slate-300 mb-6">{challenge.description}</p>
           <div className="bg-black/50 p-4 rounded-xl border border-slate-600">
             <h4 className="text-sm font-bold text-slate-400 uppercase mb-2">Objective</h4>
             <p className="font-mono text-green-400">{challenge.criteria}</p>
           </div>
        </div>

        <div className="flex flex-col gap-4">
           <div className="flex-1 bg-slate-900 rounded-3xl border-4 border-yellow-600/50 overflow-hidden flex flex-col relative shadow-[0_0_30px_rgba(234,179,8,0.1)]">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 w-full bg-[#1e293b] text-indigo-100 p-6 font-mono text-lg resize-none focus:outline-none"
              />
              <div className="p-4 bg-slate-800 flex justify-end">
                <Button onClick={handleRun} disabled={isRunning} variant="primary">
                  {isRunning ? 'Compiling...' : 'Submit Solution'}
                </Button>
              </div>
           </div>
           <div className="h-32 bg-black rounded-2xl p-4 font-mono text-sm border border-slate-700 overflow-auto">
             <div className="text-slate-500 mb-1">STDOUT {'>'}</div>
             <pre className="text-white">{output}</pre>
           </div>
        </div>
      </div>
    </div>
  );
};