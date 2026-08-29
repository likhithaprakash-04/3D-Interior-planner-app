import React, { useState, useEffect } from 'react';
import { ActiveTab, InteriorRoomType } from '../types';
import { Mic, MicOff, Volume2, Sparkles, X, Check, ArrowRight } from 'lucide-react';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: ActiveTab) => void;
  onSelectInteriorRoom?: (room: InteriorRoomType) => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSelectInteriorRoom,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [responseMessage, setResponseMessage] = useState('Listening... Speak a command or tap a quick prompt below.');
  const [activeCommand, setActiveCommand] = useState<string | null>(null);

  const sampleCommands = [
    { label: '"Show me the Modular Kitchen"', action: () => { onNavigate('interior'); onSelectInteriorRoom?.('Modular Kitchen'); } },
    { label: '"Check Vastu compliance score"', action: () => onNavigate('vastu') },
    { label: '"Open 3D Exterior Studio"', action: () => onNavigate('exterior') },
    { label: '"Take me to 360° Walkthrough"', action: () => onNavigate('walkthrough') },
    { label: '"Show Budget & Payment milestones"', action: () => onNavigate('budget') },
    { label: '"Book an Architect video call"', action: () => onNavigate('architect') },
    { label: '"Compare 2D Floor Plans"', action: () => onNavigate('floorplans') },
  ];

  useEffect(() => {
    if (!isOpen) {
      setIsListening(false);
      setTranscript('');
      setResponseMessage('Listening... Speak a command or tap a quick prompt below.');
      return;
    }

    setIsListening(true);
    // Speech Recognition setup if supported
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    let recognition: any = null;

    if (SpeechRecognition) {
      try {
        recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-IN';

        recognition.onresult = (event: any) => {
          const current = event.resultIndex;
          const text = event.results[current][0].transcript;
          setTranscript(text);
          processVoiceCommand(text);
        };

        recognition.onerror = (e: any) => {
          console.warn('Speech recognition warning:', e);
        };

        const startPromise = recognition.start();
        if (startPromise && typeof startPromise.catch === 'function') {
          startPromise.catch(() => {});
        }
      } catch (err) {
        console.warn('Speech recognition not available or permission denied:', err);
      }
    }

    return () => {
      if (recognition) {
        try {
          recognition.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [isOpen]);

  const processVoiceCommand = (cmd: string) => {
    const lower = cmd.toLowerCase();
    setActiveCommand(cmd);

    if (lower.includes('kitchen')) {
      setResponseMessage('Opening Modular Kitchen in 3D Interior Studio...');
      setTimeout(() => {
        onNavigate('interior');
        onSelectInteriorRoom?.('Modular Kitchen');
        onClose();
      }, 1000);
    } else if (lower.includes('bedroom') || lower.includes('bed')) {
      setResponseMessage('Opening Master Bedroom in 3D Interior Studio...');
      setTimeout(() => {
        onNavigate('interior');
        onSelectInteriorRoom?.('Master Bedroom');
        onClose();
      }, 1000);
    } else if (lower.includes('vastu')) {
      setResponseMessage('Navigating to Vastu Prakara Engine...');
      setTimeout(() => {
        onNavigate('vastu');
        onClose();
      }, 1000);
    } else if (lower.includes('exterior') || lower.includes('elevation')) {
      setResponseMessage('Loading 3D Exterior Elevation Studio...');
      setTimeout(() => {
        onNavigate('exterior');
        onClose();
      }, 1000);
    } else if (lower.includes('360') || lower.includes('walkthrough') || lower.includes('vr')) {
      setResponseMessage('Launching Immersive 360° Walkthrough...');
      setTimeout(() => {
        onNavigate('walkthrough');
        onClose();
      }, 1000);
    } else if (lower.includes('budget') || lower.includes('payment') || lower.includes('cost')) {
      setResponseMessage('Opening Budget & Milestone Breakdown...');
      setTimeout(() => {
        onNavigate('budget');
        onClose();
      }, 1000);
    } else if (lower.includes('architect') || lower.includes('call') || lower.includes('consult')) {
      setResponseMessage('Opening Architect Booking & Consultation Hub...');
      setTimeout(() => {
        onNavigate('architect');
        onClose();
      }, 1000);
    } else if (lower.includes('plan') || lower.includes('2d')) {
      setResponseMessage('Loading 2D Architectural Floor Plans Catalogue...');
      setTimeout(() => {
        onNavigate('floorplans');
        onClose();
      }, 1000);
    } else {
      setResponseMessage(`Recognized: "${cmd}". Select a matching action below or try again.`);
    }
  };

  const executeCommand = (cmd: { label: string; action: () => void }) => {
    setTranscript(cmd.label);
    setResponseMessage(`Executing: ${cmd.label}`);
    setTimeout(() => {
      cmd.action();
      onClose();
    }, 400);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#FFF9EF] border border-[#D5C3B9] w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 bg-[#EDE0D0] border-b border-[#E7E2D9] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#502C12] text-[#FFE088] flex items-center justify-center shadow-sm">
              <Volume2 size={20} />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#502C12]">BuildMyHome Voice Assistant</h3>
              <p className="text-xs text-[#805533]">Hands-Free 3D Navigation & Vastu Guidance</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/60 text-[#83746C] hover:text-[#502C12]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Voice Visualizer Waveform */}
        <div className="p-8 text-center bg-gradient-to-b from-[#FFF9EF] to-[#F5EFE6] flex flex-col items-center justify-center space-y-4">
          <div className="relative">
            <div
              className={`w-24 h-24 rounded-full flex items-center justify-center shadow-xl transition-all ${
                isListening
                  ? 'bg-gradient-to-br from-[#6B4226] to-[#4A3121] text-[#FFE088] ring-8 ring-[#E9B08C]/50 animate-pulse'
                  : 'bg-[#83746C] text-white'
              }`}
            >
              <Mic size={36} />
            </div>
            {isListening && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                LIVE
              </span>
            )}
          </div>

          <div className="min-h-[50px] flex flex-col items-center justify-center">
            {transcript ? (
              <p className="text-base font-bold text-[#502C12]">"{transcript}"</p>
            ) : (
              <div className="flex gap-1 items-center justify-center py-1">
                {[40, 70, 30, 90, 50, 80, 20].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 bg-[#6B4226] rounded-full animate-bounce"
                    style={{ height: `${h * 0.4}px`, animationDelay: `${i * 100}ms` }}
                  />
                ))}
              </div>
            )}
            <p className="text-xs text-[#805533] mt-1 font-medium">{responseMessage}</p>
          </div>
        </div>

        {/* Quick Command Suggestions */}
        <div className="p-5 border-t border-[#E7E2D9] bg-[#F9F3EA]">
          <div className="text-xs font-bold text-[#4A3121] mb-2 flex items-center gap-1.5">
            <Sparkles size={14} className="text-[#C5A059]" />
            Try Saying or Tap:
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
            {sampleCommands.map((cmd, idx) => (
              <button
                key={idx}
                onClick={() => executeCommand(cmd)}
                className="text-left px-3 py-2 rounded-xl bg-white border border-[#D5C3B9] hover:border-[#6B4226] hover:bg-[#F5EFE6] text-xs font-medium text-[#502C12] transition-colors flex items-center justify-between group shadow-2xs"
              >
                <span className="truncate">{cmd.label}</span>
                <ArrowRight size={12} className="text-[#83746C] group-hover:text-[#6B4226] shrink-0 ml-1" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
