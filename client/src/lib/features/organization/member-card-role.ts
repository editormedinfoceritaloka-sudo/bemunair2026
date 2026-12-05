import type { OrganizationMember } from '$lib/types';

const fallbackRoles: Partial<Record<OrganizationMember['position_type'], string>> = {
  MENKO: 'Menteri Koordinator',
  MENTERI: 'MENTERI',
  MINISTER: 'MENTERI',
  KABIRO: 'KEPALA BIRO',
  DEPUTI: 'DEPUTI',
  KEPALA: 'KEPALA PAK'
};

export function memberCardRole({ position, position_type }: OrganizationMember): string {
  const trimmedPosition = position?.trim() ?? '';

  if (
    position_type === 'DIRJEN' ||
    position_type === 'DIRECTOR_GENERAL' ||
    /^direktur jend(e)?ral\b/i.test(trimmedPosition)
  ) {
    return 'Direktur Jenderal';
  }

  if (
    position_type === 'KABIRO' ||
    /^kepala biro\b/i.test(trimmedPosition)
  ) {
    return 'Kepala Biro';
  }

  return trimmedPosition || fallbackRoles[position_type] || position_type;
}
