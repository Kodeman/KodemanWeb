import { redirect } from 'next/navigation'

// The old /projects page is superseded by §02 The Evidence.
export default function ProjectsRedirect() {
  redirect('/evidence')
}
