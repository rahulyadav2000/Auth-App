type Props = {
  params: Promise<{ id: string }>;
};

export default async function UserProfile({ params }: Props) {
  const { id } = await params;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p className="text-2xl">Profile page</p>
      <span className="p-2 rounded-2xl bg-blue-900 text-amber-300">{id}</span>
    </div>
  );
}
