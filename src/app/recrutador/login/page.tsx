import RecruiterLoginInfo from "@/components/recrutador/RecruiterLoginInfo";
import RecruiterLoginForm from "@/components/recrutador/RecruiterLoginForm";
import Footer from "@/components/layout/footer";

export default function RecruiterLoginPage() {
  return (
    <>
      <main className="flex min-h-[calc(100vh-84px)] items-center px-6 py-12 sm:px-10 lg:px-16 lg:flex-col">
        <div className="flex lg:flex-row items-center justify-center gap-16 lg:gap-44 flex-col w-full">
          <RecruiterLoginInfo />

          <div className="flex justify-center lg:justify-end">
            <RecruiterLoginForm />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
