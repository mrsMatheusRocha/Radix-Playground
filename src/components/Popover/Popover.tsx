import { Popover } from "radix-ui";
import './styles.css';

export default function Popovers() {
  return (
    <Popover.Root                                           >
      <Popover.Trigger className="PopoverTrigger">
        Mais informações
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="PopoverContent">
          Mais algumas informações
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
