export const mockUsers = {
  superman: {
    id: "superman",
    name: "Super User",
    globalRole: "super",
    roles: []
  },
  suaAdmin: {
    id: "suaAdmin",
    name: "Sua Admin",
    globalRole: null,
    roles: [
      {
        tenant: "sua",
        role: "admin",
        permissions: ["block.edit", "notice.edit", "schedule.edit"]
      }
    ]
  },
  happyManager: {
    id: "happyManager",
    name: "Happy Manager",
    globalRole: null,
    roles: [
      {
        tenant: "happy",
        role: "manager",
        permissions: ["block.edit"]
      }
    ]
  },
  viewer: {
    id: "viewer",
    name: "Read Only User",
    globalRole: null,
    roles: [
      {
        tenant: "sua",
        role: "manager",
        permissions: []
      }
    ]
  }
};

export function getUserById(userId) {
  if (!userId) {
    return null;
  }

  return mockUsers[userId] ?? null;
}