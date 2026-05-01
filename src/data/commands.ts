import fixture from './commands.fixture.json';

export type CommandParam = {
  name: string;
  optional: boolean;
  description?: string;
};

export type CommandExample = {
  input: string;
  output?: string;
};

export type Command = {
  name: string;
  aliases?: string[];
  summary: string;
  syntax: string;
  params?: CommandParam[];
  examples?: CommandExample[];
  notes?: string;
};

export type Group = {
  id: string;
  label: string;
  description: string;
  commands: Command[];
};

export type Category = {
  id: string;
  label: string;
  description: string;
  groups: Group[];
};

export type CommandsRegistry = {
  version: string;
  generatedAt: string;
  note?: string;
  categories: Category[];
};

export const registry = fixture as CommandsRegistry;

export const slugify = (input: string): string =>
  input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'cmd';

export const getCategory = (id: string): Category => {
  const cat = registry.categories.find((c) => c.id === id);
  if (!cat) throw new Error(`Unknown command category "${id}"`);
  return cat;
};

export const getGroup = (
  categoryId: string,
  groupId: string,
): { category: Category; group: Group } => {
  const category = getCategory(categoryId);
  const group = category.groups.find((g) => g.id === groupId);
  if (!group) throw new Error(`Unknown group "${groupId}" in category "${categoryId}"`);
  return { category, group };
};

export const getCommand = (
  name: string,
): { command: Command; group: Group; category: Category } => {
  for (const category of registry.categories) {
    for (const group of category.groups) {
      const command = group.commands.find((c) => c.name === name);
      if (command) return { command, group, category };
    }
  }
  throw new Error(`Unknown command "${name}"`);
};

export const commandHref = (
  category: Category,
  group: Group,
  command: Command,
): string => `/docs/client/comandi/${category.id}/${group.id}/${slugify(command.name)}`;

export const groupHref = (category: Category, group: Group): string =>
  `/docs/client/comandi/${category.id}/${group.id}`;
