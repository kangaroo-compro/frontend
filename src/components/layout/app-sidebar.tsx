import { Link, useLocation } from 'react-router-dom'
import logo from '@/assets/logo.png'
import logoWhite from '@/assets/logo-white.webp'
import {
  Cpu,
  FileText,
  History,
  LayoutDashboard,
  Radio,
  ShieldCheck,
  Users,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { PERMISSIONS } from '@/features/accounts/permissions'
import { useCan } from '@/features/auth/access'

const monitoringItems = [
  {
    title: 'Dashboard',
    url: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'History',
    url: '/history',
    icon: History,
  },
  {
    title: 'Report',
    url: '/report',
    icon: FileText,
  },
]

const settingsItems = [
  {
    title: 'Machine',
    url: '/manage-machine',
    icon: Cpu,
  },
  {
    title: 'Users',
    url: '/users',
    icon: Users,
  },
  {
    title: 'Roles',
    url: '/role',
    icon: ShieldCheck,
  },
]

export function AppSidebar() {
  const location = useLocation()
  const canReadDashboard = useCan(PERMISSIONS.dashboard)
  const canReadRoles = useCan(PERMISSIONS.roleRead)
  const canReadReports = useCan(PERMISSIONS.report)
  const canReadHistory = useCan(PERMISSIONS.history)
  const canReadUsers = useCan(PERMISSIONS.userRead)
  const canReadMachines = useCan(PERMISSIONS.machineRead)
  const visibleMonitoring = monitoringItems.filter((item) => {
    if (item.url === '/dashboard') return canReadDashboard
    if (item.url === '/report') return canReadReports
    if (item.url === '/history') return canReadHistory
    return true
  })
  const visibleSettings = settingsItems.filter((item) => {
    if (item.url === '/users') return canReadUsers
    if (item.url === '/role') return canReadRoles
    if (item.url === '/manage-machine') return canReadMachines
    return true
  })

  return (
    <Sidebar collapsible="icon" className="border-r">
      {/* h-16 on purpose: the app bar next to it is h-16 too, so the two bottom borders sit on one line. */}
      <SidebarHeader className="h-16 shrink-0 flex-row items-center justify-between gap-0 border-b px-4 py-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2">
        <Link to="/dashboard" className="flex items-center gap-2 font-bold tracking-tight text-foreground">
          <div className="flex items-center group-data-[collapsible=icon]:hidden">
            <img
              src={logo}
              alt="Perum Peruri"
              className="dark:hidden h-11 w-auto max-w-[155px] object-contain rounded-md bg-white px-2 py-0.5"
            />
            <img
              src={logoWhite}
              alt="Perum Peruri"
              className="hidden dark:block h-11 w-auto max-w-[155px] object-contain px-1 py-0.5"
            />
          </div>
          <div className="hidden size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground group-data-[collapsible=icon]:flex">
            <Radio className="size-4" aria-hidden />
          </div>
        </Link>
        <SidebarTrigger className="group-data-[collapsible=icon]:hidden" />
      </SidebarHeader>

      <SidebarContent className="px-2 py-4 group-data-[collapsible=icon]:px-0">
        {/* A group with no item the user may open is left out, label included. */}
        {visibleMonitoring.length > 0 && (
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Monitoring
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {visibleMonitoring.map((item) => {
                const isActive =
                  location.pathname === item.url ||
                  location.pathname.startsWith(`${item.url}/`) ||
                  (item.url === '/dashboard' && (location.pathname === '/' || location.pathname === '/dashboard'))
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                      className={isActive ? 'font-medium' : ''}
                    >
                      <Link to={item.url}>
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        )}

        {visibleSettings.length > 0 && (
        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Settings
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {visibleSettings.map((item) => {
                const isActive = location.pathname === item.url
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                      className={isActive ? 'font-medium' : ''}
                    >
                      <Link to={item.url}>
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        )}
      </SidebarContent>

      {/* Only holds the expand trigger of the collapsed sidebar; sign out lives in the user menu. */}
      <SidebarFooter className="hidden border-t group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:p-2">
        <SidebarTrigger className="mx-auto" />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
