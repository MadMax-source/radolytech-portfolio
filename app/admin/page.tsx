import { AdminForm } from '@/components/admin-form';

export const metadata = {
  title: 'Admin - Upload Project',
  description: 'Upload and manage your portfolio projects',
};

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Admin Panel</h1>
          <p className="text-muted-foreground mb-8">Upload and manage your portfolio projects</p>
          <AdminForm />
        </div>
      </div>
    </div>
  );
}
