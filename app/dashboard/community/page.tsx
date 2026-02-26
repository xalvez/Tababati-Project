import CommunityForm from '@/components/community/community-form';

export default function CommunityPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Main Content */}
      <main className="flex flex-1 flex-col">
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full ">
            <CommunityForm />
          </div>
        </div>
      </main>
    </div>
  );
}
