// =============================================
// app/page.tsx
// This is the HOME PAGE  →  url: "/"
// We just redirect visitors to /login
// =============================================

import { redirect } from 'next/navigation'

export default function HomePage() {
  // When someone visits "/", send them to "/login"
  redirect('/login')
}
