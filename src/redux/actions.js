export const NEXT = "NEXT";
export const BACK = "BACK";

export const UPDATE_PROFILE = "UPDATE_PROFILE";

export const ADD_EDUCATION = "ADD_EDUCATION";
export const DELETE_EDUCATION = "DELETE_EDUCATION";

export const ADD_SKILL = "ADD_SKILL";
export const DELETE_SKILL = "DELETE_SKILL";

export const ADD_PROJECT = "ADD_PROJECT";
export const DELETE_PROJECT = "DELETE_PROJECT";

export const ADD_SOCIAL = "ADD_SOCIAL";

export const next = () => ({ type: NEXT });
export const back = () => ({ type: BACK });

export const updateProfile = (data) => ({
  type: UPDATE_PROFILE,
  payload: data
});