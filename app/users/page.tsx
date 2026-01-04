// app/users/page.tsx
import { getDatabaseConnection } from '@/app/lib/database';
import { User } from '@/app/entities/User';

export default async function UsersPage() {
  let users: User[] = [];
  
  try {
    const connection = await getDatabaseConnection();
    const userRepository = connection.getRepository(User);
    users = await userRepository.find({
      order: { createdAt: 'DESC' },
      take: 10
    });
  } catch (error) {
    console.error('Error loading users:', error);
  }

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-2xl font-bold mb-6">Users</h1>
      
      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((user) => (
            <div key={user.id} className="border p-4 rounded shadow">
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-500">
                Created: {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}