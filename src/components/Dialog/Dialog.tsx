import * as React from "react";
import { Dialog } from "radix-ui";
import { Cross2Icon } from "@radix-ui/react-icons";
import "./dialog.css";

import styled from "styled-components";

export const Fieldset = styled.fieldset`
  display: flex;
  gap: 20px;
  align-items: center;
  margin-bottom: 16px;
  border: none;
`;

export const Input = styled.input`
  width: 100%;
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  border: 1px solid #e2e8f0;
  padding: 0 10px;
  font-size: 15px;
  line-height: 1;
  color: #64748b;
  height: 35px;

  &:focus {
    box-shadow: 0 0 0 1px black;
  }
`;

export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #0f172a;
  border: transparent;
  cursor: pointer;
  color: #ffffff;
  border-radius: 6px;
  padding: 0 16px;
  font-size: 16px;
  line-height: 1;
  font-weight: 500;
  height: 35px;
  user-select: none;

  &:focus:not(:focus-visible) {
    outline: 0;
  }

  &:focus-visible {
    outline: 1px solid black;
  }
`;

export const IconButton = styled.button`
  all: unset;
  font-family: inherit;
  border-radius: 100%;
  height: 25px;
  width: 25px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--violet-11);
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
`;

export const Label = styled.label`
  font-size: 15px;
  color: #000000;
  font-weight: 600;
  width: 90px;
  text-align: right;
`;

const MyDialog = () => (
  <Dialog.Root>
    <Dialog.Trigger asChild>
      <Button>Editar perfil</Button>
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="DialogOverlay" />
      <Dialog.Content className="DialogContent">
        <Dialog.Title className="DialogTitle">Editar perfil</Dialog.Title>
        <Dialog.Description className="DialogDescription">
          Faça as mudanças no seu perfil e selecione salvar.
        </Dialog.Description>
        <Fieldset>
          <Label htmlFor="name">Nome</Label>
          <Input id="name" defaultValue="Agarikov" />
        </Fieldset>
        <Fieldset>
          <Label htmlFor="username">Sobrenome</Label>
          <Input id="username" defaultValue="@agarikov" />
        </Fieldset>
        <div className="ButtonWrapper">
          <Dialog.Close asChild>
            <Button>Salvar mudanças</Button>
          </Dialog.Close>
        </div>
        <Dialog.Close asChild>
          <IconButton aria-label="Close">
            <Cross2Icon />
          </IconButton>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

export default MyDialog;
