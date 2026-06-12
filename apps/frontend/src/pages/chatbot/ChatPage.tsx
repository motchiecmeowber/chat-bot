import { Sidebar } from './components/Sidebar';
import { ChatWelcome } from './components/ChatWelcome';
import { ChatInput } from './components/ChatInput';

export function ChatPage() {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-800">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 relative">
        <div className="flex-1 flex flex-col overflow-y-auto relative">          
          <ChatWelcome />
          <div className="h-40 flex-shrink-0"></div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent pt-10 pb-6 px-4">
          <ChatInput />
        </div>        
      </div>
    </div>
  )
}