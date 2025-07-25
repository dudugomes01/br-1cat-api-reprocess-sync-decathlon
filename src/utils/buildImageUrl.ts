export const buildImageUrl = (identifier: string) => {
  return `${process.env.BASE_URL}/${identifier}/packshot.jpg?f=80x80`;
};
