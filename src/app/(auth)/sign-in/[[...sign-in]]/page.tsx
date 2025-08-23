import { SignIn } from "@clerk/nextjs";


function SignInPage() {
  return (
    <div>
      <main className="flex h-screen w-full items-center justify-center">
        <SignIn />
      </main>
    </div>
  );
}

export default SignInPage;
