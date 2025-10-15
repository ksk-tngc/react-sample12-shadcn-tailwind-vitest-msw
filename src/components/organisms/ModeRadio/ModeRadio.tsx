import { Field, FieldLabel, FieldSet } from '@/components/ui/field';
import { Item, ItemContent, ItemHeader } from '@/components/ui/item';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useTheme, type Theme } from '@/providers/ThemeProvider';
import { memo } from 'react';

/**
 * ライトモード、ダークモード切り替えラジオ
 */
export const ModeRadio = memo(() => {
  const { theme, setTheme } = useTheme();

  return (
    <Item variant={theme === 'light' ? 'outline' : 'muted'} className="px-6">
      <ItemHeader className="font-semibold">テーマ</ItemHeader>
      <ItemContent>
        <FieldSet>
          <RadioGroup
            defaultValue={theme}
            onValueChange={(value) => setTheme(value as Theme)}
            className="w-fit sm:grid sm:grid-cols-[repeat(3,max-content)] sm:gap-x-5"
          >
            <Field orientation="horizontal">
              <RadioGroupItem value="light" id="light" />
              <FieldLabel htmlFor="light" className="font-normal">
                ライト
              </FieldLabel>
            </Field>

            <Field orientation="horizontal">
              <RadioGroupItem value="dark" id="dark" />
              <FieldLabel htmlFor="dark" className="font-normal">
                ダーク
              </FieldLabel>
            </Field>

            <Field orientation="horizontal">
              <RadioGroupItem value="system" id="system" />
              <FieldLabel htmlFor="system" className="font-normal">
                システム
              </FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
      </ItemContent>
    </Item>
  );
});
