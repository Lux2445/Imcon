export type UserType = {
  id: string
  phone: string
  fullName: string
  photo: string | null
}

export type UserProfileType = {
  name: string
  surname: string
  photo: string | null
  region: string | null
  schoolId: string | null
  school_name: string | null
  class_number: number | null
  specialization: string | null
}

export type UserItemType = {
  id: string
  name: string
  email: string
  surname: string
  is_blocked: boolean
  schoolId: string | null
  in_organization: boolean
  school_name: string | null
}

export type AdminItemType = {
  id: string
  name: string
  email: string
  surname: string
  created_at: number
  updated_at: number
}

export type ModeratorItemType = {
  id: string
  name: string
  email: string
  surname: string
  created_at: number
  updated_at: number
}

export enum UserKind {
  user = "user",
  admin = "admin",
  owner = "owner",
  moderator = "moderator",
}
