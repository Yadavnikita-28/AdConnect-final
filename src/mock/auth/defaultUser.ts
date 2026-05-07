export type AppUserProfile = {
  name: string
  email?: string
  avatar: string
}

export const defaultUserProfile: AppUserProfile = {
  name: 'Nikita Yadav',
  email: 'nikita@example.com',
  avatar: 'https://i.pravatar.cc/150?img=1',
}
