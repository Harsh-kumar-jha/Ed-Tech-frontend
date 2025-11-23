import { Award, BarChart, BookOpen, Compass, DollarSign, FileText, LayoutDashboard, Settings, Users } from "lucide-react"


export const studentLinks = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/student" },
  { icon: BookOpen, label: "My Courses", href: "/dashboard/student/courses" },
  { icon: Compass, label: "Browse", href: "/courses" },
  { icon: Award, label: "Certificates", href: "/dashboard/student/certificates" },
]

export const instructorLinks = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/instructor" },
  { icon: FileText, label: "My Courses", href: "/dashboard/instructor/courses" },
  { icon: Users, label: "Students", href: "/dashboard/instructor/students" },
  { icon: BarChart, label: "Analytics", href: "/dashboard/instructor/analytics" },
  { icon: DollarSign, label: "Earnings", href: "/dashboard/instructor/earnings" },
]

export const adminLinks = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard/admin" },
  { icon: Users, label: "Manage Users", href: "/dashboard/admin/users" },
  { icon: Settings, label: "Role Management", href: "/dashboard/admin/roles" },
  { icon: BookOpen, label: "Manage Courses", href: "/dashboard/admin/courses" },
  { icon: DollarSign, label: "Revenue", href: "/dashboard/admin/revenue" },
  { icon: Settings, label: "Settings", href: "/dashboard/admin/settings" },
]