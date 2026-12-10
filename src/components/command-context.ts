import { inject, provide, type InjectionKey, type Ref } from 'vue';

export interface CommandContext {
  selected: Ref<string | null>;
  highlighted: Ref<string | null>;
  /** Value that owns the roving tab stop. */
  tabStop: Ref<string | null>;
  idFor: (value: string) => string;
  highlight: (value: string, options?: { focus?: boolean; select?: boolean }) => void;
  select: (value: string) => void;
}

const CommandKey: InjectionKey<CommandContext> = Symbol('MakoCommand');

export function provideCommand(ctx: CommandContext) {
  provide(CommandKey, ctx);
}

export function injectCommand(): CommandContext {
  const ctx = inject(CommandKey, null);
  if (!ctx) throw new Error('CommandItem must be used inside <CommandList>.');
  return ctx;
}
