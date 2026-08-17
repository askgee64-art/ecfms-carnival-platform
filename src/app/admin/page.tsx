import { ArrowUpRight, Users, Ticket, Activity } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div>
      <h2 className="font-serif text-3xl font-bold mb-8">Platform Overview</h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Total Registrations", val: "1,245", icon: Users, trend: "+12%" },
          { label: "Ticket Revenue", val: "₦12.4M", icon: Ticket, trend: "+8%" },
          { label: "Active Programs", val: "24", icon: Activity, trend: "0%" },
          { label: "Approved Vendors", val: "156", icon: ArrowUpRight, trend: "+24%" },
        ].map((stat, i) => (
          <div key={i} className="bg-[#111111] border border-[#27272a] rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-theme-textMuted font-medium text-sm">{stat.label}</span>
              <stat.icon size={20} className="text-theme-gold" />
            </div>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold font-serif">{stat.val}</span>
              <span className="text-green-500 text-sm font-medium">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#111111] border border-[#27272a] rounded-xl p-6">
          <h3 className="font-serif text-xl font-bold mb-6">Recent Registrations</h3>
          <div className="space-y-4">
            {[
              { name: "Chukwuemeka Okonkwo", type: "Ichie VIP Pass", time: "2 mins ago", status: "Paid" },
              { name: "Ngozi Eze", type: "General Admission", time: "15 mins ago", status: "Paid" },
              { name: "Diaspora Union Dallas", type: "Diaspora Patron", time: "1 hour ago", status: "Pending" },
            ].map((reg, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-[#18181b] rounded-lg border border-[#3f3f46]">
                <div>
                  <p className="font-bold">{reg.name}</p>
                  <p className="text-sm text-theme-textMuted">{reg.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-theme-textMuted mb-1">{reg.time}</p>
                  <span className={`text-xs px-2 py-1 rounded font-medium ${reg.status === 'Paid' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {reg.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#111111] border border-[#27272a] rounded-xl p-6">
          <h3 className="font-serif text-xl font-bold mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 bg-[#18181b] border border-[#3f3f46] rounded-lg hover:border-theme-gold transition-colors text-sm font-medium">
              + Create New Program
            </button>
            <button className="w-full text-left px-4 py-3 bg-[#18181b] border border-[#3f3f46] rounded-lg hover:border-theme-gold transition-colors text-sm font-medium">
              + Add Ticket Tier
            </button>
            <button className="w-full text-left px-4 py-3 bg-[#18181b] border border-[#3f3f46] rounded-lg hover:border-theme-gold transition-colors text-sm font-medium">
              + Review Vendor Applications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
