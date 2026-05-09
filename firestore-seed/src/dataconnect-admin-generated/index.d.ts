import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export interface AddGroupMemberData {
  groupMember_insert: {
    groupId: UUIDString;
    userId: UUIDString;
  };
}

export interface AddGroupMemberVariables {
  groupId: UUIDString;
  userId: UUIDString;
  role: string;
}

export interface CreateGroupData {
  group_insert: {
    id: UUIDString;
  };
}

export interface CreateGroupVariables {
  name: string;
  unitId: UUIDString;
}

export interface CreateNotificationData {
  notification_insert: {
    id: UUIDString;
  };
}

export interface CreateNotificationVariables {
  userId: UUIDString;
  title: string;
  body: string;
  type: string;
}

export interface CreateTaskData {
  task_insert: {
    id: UUIDString;
  };
}

export interface CreateTaskVariables {
  title: string;
  description?: string | null;
  status: string;
  priority: string;
  dueDate: TimestampString;
  estimatedHours?: number | null;
  assignedToId: UUIDString;
  createdById: UUIDString;
  unitId: UUIDString;
}

export interface CreateUnitData {
  unit_insert: {
    id: UUIDString;
  };
}

export interface CreateUnitVariables {
  code: string;
  name: string;
  lecturerId: UUIDString;
  credits: number;
  semester: string;
  maxStudents: number;
  description?: string | null;
}

export interface CreateUserData {
  user_insert: {
    id: UUIDString;
  };
}

export interface CreateUserVariables {
  uid: string;
  email: string;
  name: string;
  role: string;
  studentId?: string | null;
  program?: string | null;
  year?: number | null;
  department?: string | null;
  photoUrl?: string | null;
}

export interface DeleteTaskData {
  task_delete?: {
    id: UUIDString;
  };
}

export interface DeleteTaskVariables {
  id: UUIDString;
}

export interface DeleteUserByUidData {
  user_deleteMany: number;
}

export interface DeleteUserByUidVariables {
  uid: string;
}

export interface DeleteUserData {
  user_delete?: {
    id: UUIDString;
  };
}

export interface DeleteUserVariables {
  id: UUIDString;
}

export interface DropUnitData {
  enrollment_deleteMany: number;
}

export interface DropUnitVariables {
  studentId: UUIDString;
  unitId: UUIDString;
}

export interface EnrollInUnitData {
  enrollment_insert: {
    studentId: UUIDString;
    unitId: UUIDString;
  };
}

export interface EnrollInUnitVariables {
  studentId: UUIDString;
  unitId: UUIDString;
}

export interface Enrollment_Key {
  studentId: UUIDString;
  unitId: UUIDString;
  __typename?: 'Enrollment_Key';
}

export interface GetGroupForUnitData {
  groups: ({
    id: UUIDString;
    name: string;
    unit: {
      code: string;
      name: string;
    };
      createdAt: TimestampString;
  } & Group_Key)[];
}

export interface GetGroupForUnitVariables {
  unitId: UUIDString;
}

export interface GetGroupsForUserData {
  groupMembers: ({
    group: {
      id: UUIDString;
      name: string;
      unit: {
        code: string;
        name: string;
      };
        createdAt: TimestampString;
    } & Group_Key;
      role: string;
      joinedAt: TimestampString;
  })[];
}

export interface GetGroupsForUserVariables {
  userId: UUIDString;
}

export interface GetUnitByCodeData {
  units: ({
    id: UUIDString;
    code: string;
    name: string;
    description?: string | null;
    credits: number;
    semester: string;
    maxStudents: number;
    lecturerId: UUIDString;
  } & Unit_Key)[];
}

export interface GetUnitByCodeVariables {
  code: string;
}

export interface GetUserData {
  users: ({
    id: UUIDString;
    uid: string;
    email: string;
    name: string;
    role: string;
    studentId?: string | null;
    program?: string | null;
    year?: number | null;
    department?: string | null;
    photoUrl?: string | null;
    createdAt: TimestampString;
  } & User_Key)[];
}

export interface GetUserVariables {
  uid: string;
}

export interface GroupMember_Key {
  groupId: UUIDString;
  userId: UUIDString;
  __typename?: 'GroupMember_Key';
}

export interface Group_Key {
  id: UUIDString;
  __typename?: 'Group_Key';
}

export interface ListAllUnitsData {
  units: ({
    id: UUIDString;
    code: string;
    name: string;
    description?: string | null;
    credits: number;
    semester: string;
    maxStudents: number;
    lecturerId: UUIDString;
  } & Unit_Key)[];
}

export interface ListAllUsersData {
  users: ({
    id: UUIDString;
    uid: string;
    email: string;
    name: string;
    role: string;
    studentId?: string | null;
    program?: string | null;
    year?: number | null;
    department?: string | null;
    photoUrl?: string | null;
    createdAt: TimestampString;
  } & User_Key)[];
}

export interface ListEnrolledStudentsData {
  enrollments: ({
    student: {
      id: UUIDString;
      uid: string;
      name: string;
      email: string;
      photoUrl?: string | null;
    } & User_Key;
      enrolledAt: TimestampString;
      status: string;
  })[];
}

export interface ListEnrolledStudentsVariables {
  unitId: UUIDString;
}

export interface ListEnrolledUnitsData {
  enrollments: ({
    unit: {
      id: UUIDString;
      code: string;
      name: string;
      description?: string | null;
      credits: number;
      semester: string;
      lecturerId: UUIDString;
    } & Unit_Key;
      enrolledAt: TimestampString;
      status: string;
  })[];
}

export interface ListEnrolledUnitsVariables {
  studentId: UUIDString;
}

export interface ListGroupMembersData {
  groupMembers: ({
    user: {
      id: UUIDString;
      uid: string;
      name: string;
      photoUrl?: string | null;
    } & User_Key;
      role: string;
      joinedAt: TimestampString;
  })[];
}

export interface ListGroupMembersVariables {
  groupId: UUIDString;
}

export interface ListMessagesData {
  messages: ({
    id: UUIDString;
    text: string;
    timestamp: TimestampString;
    sender: {
      uid: string;
      name: string;
      photoUrl?: string | null;
    };
  } & Message_Key)[];
}

export interface ListMessagesVariables {
  groupId: UUIDString;
}

export interface ListNotificationsData {
  notifications: ({
    id: UUIDString;
    title: string;
    body: string;
    type: string;
    read: boolean;
    createdAt: TimestampString;
    task?: {
      id: UUIDString;
      title: string;
    } & Task_Key;
      group?: {
        id: UUIDString;
        name: string;
      } & Group_Key;
  } & Notification_Key)[];
}

export interface ListNotificationsVariables {
  userId: UUIDString;
}

export interface ListOverdueTasksData {
  tasks: ({
    id: UUIDString;
    title: string;
    dueDate: TimestampString;
    assignedTo: {
      id: UUIDString;
      name: string;
    } & User_Key;
  } & Task_Key)[];
}

export interface ListTasksByUnitData {
  tasks: ({
    id: UUIDString;
    title: string;
    description?: string | null;
    status: string;
    priority: string;
    dueDate: TimestampString;
    estimatedHours?: number | null;
    completedHours?: number | null;
  } & Task_Key)[];
}

export interface ListTasksByUnitVariables {
  unitId: UUIDString;
  assignedToId: UUIDString;
}

export interface ListTasksByUserData {
  tasks: ({
    id: UUIDString;
    title: string;
    description?: string | null;
    status: string;
    priority: string;
    dueDate: TimestampString;
    estimatedHours?: number | null;
    completedHours?: number | null;
    createdAt: TimestampString;
    unit: {
      code: string;
      name: string;
    };
      createdBy: {
        name: string;
      };
  } & Task_Key)[];
}

export interface ListTasksByUserVariables {
  assignedToId: UUIDString;
}

export interface ListTasksDueSoonData {
  tasks: ({
    id: UUIDString;
    title: string;
    dueDate: TimestampString;
    assignedTo: {
      id: UUIDString;
      name: string;
    } & User_Key;
  } & Task_Key)[];
}

export interface MarkNotificationReadData {
  notification_update?: {
    id: UUIDString;
  };
}

export interface MarkNotificationReadVariables {
  id: UUIDString;
}

export interface Message_Key {
  id: UUIDString;
  __typename?: 'Message_Key';
}

export interface Notification_Key {
  id: UUIDString;
  __typename?: 'Notification_Key';
}

export interface SendMessageData {
  message_insert: {
    id: UUIDString;
  };
}

export interface SendMessageVariables {
  groupId: UUIDString;
  senderId: UUIDString;
  text: string;
}

export interface Task_Key {
  id: UUIDString;
  __typename?: 'Task_Key';
}

export interface Unit_Key {
  id: UUIDString;
  __typename?: 'Unit_Key';
}

export interface UpdateTaskStatusData {
  task_update?: {
    id: UUIDString;
  };
}

export interface UpdateTaskStatusVariables {
  id: UUIDString;
  status: string;
  completedHours: number;
}

export interface UpdateUserProfileData {
  user_updateMany: number;
}

export interface UpdateUserProfileVariables {
  uid: string;
  name?: string | null;
  program?: string | null;
  year?: number | null;
  department?: string | null;
  photoUrl?: string | null;
}

export interface UpdateUserRoleData {
  user_update?: {
    id: UUIDString;
  };
}

export interface UpdateUserRoleVariables {
  id: UUIDString;
  role: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to execute without passing in DataConnect. */
export function createUser(dc: DataConnect, vars: CreateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;
/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function createUser(vars: CreateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;

/** Generated Node Admin SDK operation action function for the 'GetUser' Query. Allow users to execute without passing in DataConnect. */
export function getUser(dc: DataConnect, vars: GetUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserData>>;
/** Generated Node Admin SDK operation action function for the 'GetUser' Query. Allow users to pass in custom DataConnect instances. */
export function getUser(vars: GetUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserData>>;

/** Generated Node Admin SDK operation action function for the 'ListAllUsers' Query. Allow users to execute without passing in DataConnect. */
export function listAllUsers(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListAllUsersData>>;
/** Generated Node Admin SDK operation action function for the 'ListAllUsers' Query. Allow users to pass in custom DataConnect instances. */
export function listAllUsers(options?: OperationOptions): Promise<ExecuteOperationResponse<ListAllUsersData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateUserRole' Mutation. Allow users to execute without passing in DataConnect. */
export function updateUserRole(dc: DataConnect, vars: UpdateUserRoleVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserRoleData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateUserRole' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateUserRole(vars: UpdateUserRoleVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserRoleData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteUser' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteUser(dc: DataConnect, vars: DeleteUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteUserData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteUser(vars: DeleteUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteUserData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteUserByUid' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteUserByUid(dc: DataConnect, vars: DeleteUserByUidVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteUserByUidData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteUserByUid' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteUserByUid(vars: DeleteUserByUidVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteUserByUidData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateUserProfile' Mutation. Allow users to execute without passing in DataConnect. */
export function updateUserProfile(dc: DataConnect, vars: UpdateUserProfileVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserProfileData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateUserProfile' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateUserProfile(vars: UpdateUserProfileVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserProfileData>>;

/** Generated Node Admin SDK operation action function for the 'ListAllUnits' Query. Allow users to execute without passing in DataConnect. */
export function listAllUnits(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListAllUnitsData>>;
/** Generated Node Admin SDK operation action function for the 'ListAllUnits' Query. Allow users to pass in custom DataConnect instances. */
export function listAllUnits(options?: OperationOptions): Promise<ExecuteOperationResponse<ListAllUnitsData>>;

/** Generated Node Admin SDK operation action function for the 'GetUnitByCode' Query. Allow users to execute without passing in DataConnect. */
export function getUnitByCode(dc: DataConnect, vars: GetUnitByCodeVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUnitByCodeData>>;
/** Generated Node Admin SDK operation action function for the 'GetUnitByCode' Query. Allow users to pass in custom DataConnect instances. */
export function getUnitByCode(vars: GetUnitByCodeVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUnitByCodeData>>;

/** Generated Node Admin SDK operation action function for the 'CreateUnit' Mutation. Allow users to execute without passing in DataConnect. */
export function createUnit(dc: DataConnect, vars: CreateUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUnitData>>;
/** Generated Node Admin SDK operation action function for the 'CreateUnit' Mutation. Allow users to pass in custom DataConnect instances. */
export function createUnit(vars: CreateUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUnitData>>;

/** Generated Node Admin SDK operation action function for the 'ListEnrolledUnits' Query. Allow users to execute without passing in DataConnect. */
export function listEnrolledUnits(dc: DataConnect, vars: ListEnrolledUnitsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEnrolledUnitsData>>;
/** Generated Node Admin SDK operation action function for the 'ListEnrolledUnits' Query. Allow users to pass in custom DataConnect instances. */
export function listEnrolledUnits(vars: ListEnrolledUnitsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEnrolledUnitsData>>;

/** Generated Node Admin SDK operation action function for the 'EnrollInUnit' Mutation. Allow users to execute without passing in DataConnect. */
export function enrollInUnit(dc: DataConnect, vars: EnrollInUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<EnrollInUnitData>>;
/** Generated Node Admin SDK operation action function for the 'EnrollInUnit' Mutation. Allow users to pass in custom DataConnect instances. */
export function enrollInUnit(vars: EnrollInUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<EnrollInUnitData>>;

/** Generated Node Admin SDK operation action function for the 'DropUnit' Mutation. Allow users to execute without passing in DataConnect. */
export function dropUnit(dc: DataConnect, vars: DropUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DropUnitData>>;
/** Generated Node Admin SDK operation action function for the 'DropUnit' Mutation. Allow users to pass in custom DataConnect instances. */
export function dropUnit(vars: DropUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DropUnitData>>;

/** Generated Node Admin SDK operation action function for the 'ListEnrolledStudents' Query. Allow users to execute without passing in DataConnect. */
export function listEnrolledStudents(dc: DataConnect, vars: ListEnrolledStudentsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEnrolledStudentsData>>;
/** Generated Node Admin SDK operation action function for the 'ListEnrolledStudents' Query. Allow users to pass in custom DataConnect instances. */
export function listEnrolledStudents(vars: ListEnrolledStudentsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEnrolledStudentsData>>;

/** Generated Node Admin SDK operation action function for the 'ListTasksByUser' Query. Allow users to execute without passing in DataConnect. */
export function listTasksByUser(dc: DataConnect, vars: ListTasksByUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksByUserData>>;
/** Generated Node Admin SDK operation action function for the 'ListTasksByUser' Query. Allow users to pass in custom DataConnect instances. */
export function listTasksByUser(vars: ListTasksByUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksByUserData>>;

/** Generated Node Admin SDK operation action function for the 'ListTasksByUnit' Query. Allow users to execute without passing in DataConnect. */
export function listTasksByUnit(dc: DataConnect, vars: ListTasksByUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksByUnitData>>;
/** Generated Node Admin SDK operation action function for the 'ListTasksByUnit' Query. Allow users to pass in custom DataConnect instances. */
export function listTasksByUnit(vars: ListTasksByUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksByUnitData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTask' Mutation. Allow users to execute without passing in DataConnect. */
export function createTask(dc: DataConnect, vars: CreateTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTask' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTask(vars: CreateTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTaskStatus' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTaskStatus(dc: DataConnect, vars: UpdateTaskStatusVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTaskStatusData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTaskStatus' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTaskStatus(vars: UpdateTaskStatusVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTaskStatusData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteTask' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteTask(dc: DataConnect, vars: DeleteTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTaskData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteTask' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteTask(vars: DeleteTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTaskData>>;

/** Generated Node Admin SDK operation action function for the 'ListTasksDueSoon' Query. Allow users to execute without passing in DataConnect. */
export function listTasksDueSoon(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksDueSoonData>>;
/** Generated Node Admin SDK operation action function for the 'ListTasksDueSoon' Query. Allow users to pass in custom DataConnect instances. */
export function listTasksDueSoon(options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksDueSoonData>>;

/** Generated Node Admin SDK operation action function for the 'ListOverdueTasks' Query. Allow users to execute without passing in DataConnect. */
export function listOverdueTasks(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListOverdueTasksData>>;
/** Generated Node Admin SDK operation action function for the 'ListOverdueTasks' Query. Allow users to pass in custom DataConnect instances. */
export function listOverdueTasks(options?: OperationOptions): Promise<ExecuteOperationResponse<ListOverdueTasksData>>;

/** Generated Node Admin SDK operation action function for the 'GetGroupsForUser' Query. Allow users to execute without passing in DataConnect. */
export function getGroupsForUser(dc: DataConnect, vars: GetGroupsForUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetGroupsForUserData>>;
/** Generated Node Admin SDK operation action function for the 'GetGroupsForUser' Query. Allow users to pass in custom DataConnect instances. */
export function getGroupsForUser(vars: GetGroupsForUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetGroupsForUserData>>;

/** Generated Node Admin SDK operation action function for the 'GetGroupForUnit' Query. Allow users to execute without passing in DataConnect. */
export function getGroupForUnit(dc: DataConnect, vars: GetGroupForUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetGroupForUnitData>>;
/** Generated Node Admin SDK operation action function for the 'GetGroupForUnit' Query. Allow users to pass in custom DataConnect instances. */
export function getGroupForUnit(vars: GetGroupForUnitVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetGroupForUnitData>>;

/** Generated Node Admin SDK operation action function for the 'ListGroupMembers' Query. Allow users to execute without passing in DataConnect. */
export function listGroupMembers(dc: DataConnect, vars: ListGroupMembersVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListGroupMembersData>>;
/** Generated Node Admin SDK operation action function for the 'ListGroupMembers' Query. Allow users to pass in custom DataConnect instances. */
export function listGroupMembers(vars: ListGroupMembersVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListGroupMembersData>>;

/** Generated Node Admin SDK operation action function for the 'CreateGroup' Mutation. Allow users to execute without passing in DataConnect. */
export function createGroup(dc: DataConnect, vars: CreateGroupVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateGroupData>>;
/** Generated Node Admin SDK operation action function for the 'CreateGroup' Mutation. Allow users to pass in custom DataConnect instances. */
export function createGroup(vars: CreateGroupVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateGroupData>>;

/** Generated Node Admin SDK operation action function for the 'AddGroupMember' Mutation. Allow users to execute without passing in DataConnect. */
export function addGroupMember(dc: DataConnect, vars: AddGroupMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<AddGroupMemberData>>;
/** Generated Node Admin SDK operation action function for the 'AddGroupMember' Mutation. Allow users to pass in custom DataConnect instances. */
export function addGroupMember(vars: AddGroupMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<AddGroupMemberData>>;

/** Generated Node Admin SDK operation action function for the 'ListMessages' Query. Allow users to execute without passing in DataConnect. */
export function listMessages(dc: DataConnect, vars: ListMessagesVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListMessagesData>>;
/** Generated Node Admin SDK operation action function for the 'ListMessages' Query. Allow users to pass in custom DataConnect instances. */
export function listMessages(vars: ListMessagesVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListMessagesData>>;

/** Generated Node Admin SDK operation action function for the 'SendMessage' Mutation. Allow users to execute without passing in DataConnect. */
export function sendMessage(dc: DataConnect, vars: SendMessageVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SendMessageData>>;
/** Generated Node Admin SDK operation action function for the 'SendMessage' Mutation. Allow users to pass in custom DataConnect instances. */
export function sendMessage(vars: SendMessageVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SendMessageData>>;

/** Generated Node Admin SDK operation action function for the 'ListNotifications' Query. Allow users to execute without passing in DataConnect. */
export function listNotifications(dc: DataConnect, vars: ListNotificationsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListNotificationsData>>;
/** Generated Node Admin SDK operation action function for the 'ListNotifications' Query. Allow users to pass in custom DataConnect instances. */
export function listNotifications(vars: ListNotificationsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListNotificationsData>>;

/** Generated Node Admin SDK operation action function for the 'MarkNotificationRead' Mutation. Allow users to execute without passing in DataConnect. */
export function markNotificationRead(dc: DataConnect, vars: MarkNotificationReadVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<MarkNotificationReadData>>;
/** Generated Node Admin SDK operation action function for the 'MarkNotificationRead' Mutation. Allow users to pass in custom DataConnect instances. */
export function markNotificationRead(vars: MarkNotificationReadVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<MarkNotificationReadData>>;

/** Generated Node Admin SDK operation action function for the 'CreateNotification' Mutation. Allow users to execute without passing in DataConnect. */
export function createNotification(dc: DataConnect, vars: CreateNotificationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateNotificationData>>;
/** Generated Node Admin SDK operation action function for the 'CreateNotification' Mutation. Allow users to pass in custom DataConnect instances. */
export function createNotification(vars: CreateNotificationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateNotificationData>>;

