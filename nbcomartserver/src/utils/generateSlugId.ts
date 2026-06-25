export const generateSlugId = (
  type: string,
  name: string,
): string => {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  const uniqueId =
    Date.now().toString() + Math.floor(Math.random() * 1000);

  return `${slug}-${type}${uniqueId}`;
};