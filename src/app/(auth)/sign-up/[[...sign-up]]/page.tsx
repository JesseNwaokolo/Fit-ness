import { SignUp } from "@clerk/nextjs";


function SignUpPage() {
  return (
    <div>
      <main className="flex h-screen w-full items-center justify-center">
        <SignUp  />
      </main>
    </div>
  );
}

export default SignUpPage;
