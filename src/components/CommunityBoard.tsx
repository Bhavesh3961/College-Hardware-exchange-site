import React, { useState } from 'react';
import { 
  MessageSquare, 
  PlusCircle, 
  Clock, 
  Calendar, 
  User as UserIcon, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Building,
  Send,
  HelpCircle,
  ThumbsUp
} from 'lucide-react';
import { CommunityRequest, User, HardwareCategory } from '../types';

interface CommunityBoardProps {
  requests: CommunityRequest[];
  currentUser: User;
  onPostRequest: (request: CommunityRequest) => void;
  onOfferHardware: (requestId: string) => void;
}

export const CommunityBoard: React.FC<CommunityBoardProps> = ({
  requests,
  currentUser,
  onPostRequest,
  onOfferHardware,
}) => {
  const [showPostModal, setShowPostModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<HardwareCategory>('microcontrollers');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<'Standard' | 'Urgent (Review/Hackathon)' | 'Critical'>('Urgent (Review/Hackathon)');
  const [budgetOffer, setBudgetOffer] = useState('₹100/day');
  const [neededUntil, setNeededUntil] = useState('');

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Please fill in the title and description.');
      return;
    }

    const newReq: CommunityRequest = {
      id: `com-${Date.now()}`,
      requesterPrn: currentUser.prn,
      requesterName: currentUser.name,
      requesterDepartment: currentUser.department,
      title: title.trim(),
      category: category,
      description: description.trim(),
      neededFrom: new Date().toISOString().split('T')[0],
      neededUntil: neededUntil || 'In 3 Days',
      urgency: urgency,
      budgetOffer: budgetOffer || 'Peer exchange / Treat',
      responsesCount: 0,
      createdAt: 'Just Now',
      status: 'open',
    };

    onPostRequest(newReq);
    setShowPostModal(false);
    setTitle('');
    setDescription('');
  };

  const getUrgencyBadge = (urg: CommunityRequest['urgency']) => {
    switch (urg) {
      case 'Critical':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700 border border-red-200">
            🔥 Critical Need
          </span>
        );
      case 'Urgent (Review/Hackathon)':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
            ⚡ Review / Hackathon
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-700 border border-gray-200">
            Standard Need
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Board Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-ambient">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0A1D37]/5 text-[#0A1D37] text-xs font-semibold mb-1.5 border border-[#E2E8F0]">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            Peer-to-Peer Campus Requests
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0A1D37] font-headline">
            Student Hardware Wanted Board
          </h2>
          <p className="text-xs text-[#44474d] max-w-xl mt-0.5">
            Can’t find the module, sensor, or adapter you need in the catalog? Broadcast a request to all ADYPU engineering and design cohorts.
          </p>
        </div>

        <button
          onClick={() => setShowPostModal(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#B22222] hover:bg-[#B22222]/90 shadow-sm transition-all self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post Hardware Request</span>
        </button>
      </div>

      {/* Requests List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {requests.map((req) => (
          <div
            key={req.id}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-ambient p-5 flex flex-col justify-between hover:border-[#0A1D37]/40 transition-all hover:shadow-ambient-lg"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                {getUrgencyBadge(req.urgency)}
                <span className="text-[11px] font-mono text-[#75777e]">{req.createdAt}</span>
              </div>

              <h3 className="font-headline font-bold text-base text-[#0A1D37] line-clamp-2 mb-2">
                {req.title}
              </h3>

              <p className="text-xs text-[#44474d] leading-relaxed mb-4 line-clamp-3">
                {req.description}
              </p>

              {/* Offer & Timeline info */}
              <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] space-y-1.5 text-xs mb-4">
                <div className="flex justify-between">
                  <span className="text-[#75777e]">Budget / Reward:</span>
                  <span className="font-bold text-[#C5A059]">{req.budgetOffer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#75777e]">Needed Until:</span>
                  <span className="font-semibold text-[#0A1D37]">{req.neededUntil}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#0A1D37] text-white flex items-center justify-center text-[10px] font-bold">
                  {req.requesterName.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-[#0A1D37] truncate max-w-[110px]">{req.requesterName}</p>
                  <p className="text-[10px] text-[#75777e]">PRN: {req.requesterPrn.slice(0, 6)}...</p>
                </div>
              </div>

              <button
                onClick={() => onOfferHardware(req.id)}
                className="px-3 py-1.5 bg-[#0A1D37] hover:bg-[#B22222] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                I have this ({req.responsesCount})
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Post Request Modal */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-ambient-lg border border-[#E2E8F0] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <h3 className="font-headline font-bold text-base text-[#0A1D37]">
                Broadcast Campus Hardware Request
              </h3>
              <button onClick={() => setShowPostModal(false)} className="text-[#75777e] hover:text-[#0A1D37]">✕</button>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#44474d] mb-1">What hardware/component do you need?</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Raspberry Pi Camera Module V3, Soldering Station..."
                  className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-sm input-glow"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#44474d] mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
                  >
                    <option value="microcontrollers">1. Microcontrollers &amp; SBCs</option>
                    <option value="sensors">2. Sensors &amp; Input Modules</option>
                    <option value="actuators_motors">3. Actuators, Motors &amp; Drivers</option>
                    <option value="lab_tools">4. Lab Tools &amp; Measurement Gear</option>
                    <option value="mechanical_fab">5. Mechanical, Fab &amp; Civil Tools</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#44474d] mb-1">Urgency</label>
                  <select
                    value={urgency}
                    onChange={(e: any) => setUrgency(e.target.value)}
                    className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
                  >
                    <option value="Standard">Standard</option>
                    <option value="Urgent (Review/Hackathon)">Urgent (Review/Hackathon)</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#44474d] mb-1">Description &amp; Project Details</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Specify pin requirements, expected days needed, intended use, etc."
                  className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#44474d] mb-1">Daily Compensation / Reward</label>
                  <input
                    type="text"
                    value={budgetOffer}
                    onChange={(e) => setBudgetOffer(e.target.value)}
                    placeholder="e.g. ₹100/day or Coffee"
                    className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#44474d] mb-1">Required Until</label>
                  <input
                    type="date"
                    value={neededUntil}
                    onChange={(e) => setNeededUntil(e.target.value)}
                    className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#44474d] hover:bg-[#f3f4f5] rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-[#0A1D37] hover:bg-[#B22222] rounded-xl shadow-sm"
                >
                  Publish to Campus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
