// utils\mappers\userSearchMapper.ts

import type { ApiUserRaw } from '@/types/users/userApiTypes';
import type { UserSearchTableRow } from '@/types/users/userDomainTypes';

import { SEARCH_PANEL_GENDER } from '@/utils/constants/genders';

export function mapApiUserToSearchRow(u: ApiUserRaw): UserSearchTableRow {
  return {
    user_id: u.user_id,
    login_id: u.login_id,
    full_name: `${u.user_surname} ${u.user_name}`,
    birthday: u.birthday
      ? new Date(u.birthday).toLocaleDateString('ja-JP')
      : '',
    gender:
      SEARCH_PANEL_GENDER.find(g => g.value === String(u.gender))?.label ?? '',
    email: u.email,
    tel: u.tel,
  };
}

export function mapApiUsersToSearchRows(
  rawUsers: ApiUserRaw[]
): UserSearchTableRow[] {
  return rawUsers.map(mapApiUserToSearchRow);
}
