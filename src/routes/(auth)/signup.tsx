import { AuthLayout } from '@/components/auth/AuthLayout'
import { SignUpForm } from '@/components/auth/SignUpForm'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(auth)/signup')({
  component: SignUpPage,
})

function SignUpPage() {
  return (
    <AuthLayout
      title="Create an account"
      subtitle="Start validating your startup ideas with AI-powered insights"
      bgImage="/images/signup.jpg"
    >
      <SignUpForm />
    </AuthLayout>
  )
}
