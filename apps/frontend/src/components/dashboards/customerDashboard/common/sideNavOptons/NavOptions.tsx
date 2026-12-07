import Link from 'next/link';
import {
  FileText,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  PlusCircle,
  User,
  Bell,
} from 'lucide-react';
import { TCustomerView, type TCustomerDashboardProps } from '../../main';

const sections = [
  {
    title: 'Claims',
    items: [
      {
        icon: LayoutDashboard,
        label: 'Overview',
        value: TCustomerView.OVERVIEW,
      },
      {
        icon: ListChecks,
        label: 'My Claims',
        value: TCustomerView.MY_CLAIMS,
      },
      {
        icon: PlusCircle,
        label: 'New Claim',
        value: TCustomerView.NEW_CLAIM,
      },
      {
        icon: FileText,
        label: 'Requested Information',
        value: TCustomerView.REQUESTED_INFO,
      },
    ],
  },
  {
    title: 'Account',
    items: [
      {
        icon: User,
        label: 'My Profile',
        value: TCustomerView.PROFILE,
      },
      {
        icon: Bell,
        label: 'Notifications',
        value: TCustomerView.NOTIFICATIONS,
      },
      {
        icon: LifeBuoy,
        label: 'Help & Support',
        value: TCustomerView.SUPPORT,
      },
    ],
  },
];

export function SideNavs({ view }: TCustomerDashboardProps) {
  return (
    <nav className="mt-6 w-full space-y-5 overflow-y-auto px-2">
      {sections.map((section) => (
        <div key={section.title}>
          <h4 className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-base-content/60">
            {section.title}
          </h4>

          <div className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = view === item.value;

              return (
                <Link key={item.value} href={`/customer?view=${item.value}`}>
                  <div
                    className={`flex items-center gap-2 rounded-lg p-2 text-sm transition ${
                      isActive ? 'bg-primary text-primary-content' : 'hover:bg-base-200'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
