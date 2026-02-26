import { ProfileCard } from '@/components/profile/profile-card';

export default function DoctorProfilePage() {
  return (
    <div className="flex min-h-screen flex-col ">
      {/* Main Content */}
      <main className="flex flex-1 flex-col">
        <div className="flex-1 overflow-y-auto ">
          <div className="mx-auto w-full ">
            <ProfileCard />
          </div>
        </div>
      </main>
    </div>
  );
}
