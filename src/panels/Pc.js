import React from 'react';
import { Panel, PanelHeader, Group, Header, Div, Button } from '@vkontakte/vkui';

const Pc = ({ id, go }) => (
  <Panel id={id}>
    <PanelHeader>Компьютерная грамотность</PanelHeader>
    <Group header={<Header mode="secondary">Введение</Header>}>
      <Div>Ты узнаешь основы работы с компьютером: создание файлов, работа с текстовыми редакторами, поиск информации в интернете, основы безопасности в сети.</Div>
    </Group>
    <Div>
      <Button mode="secondary" size="m" onClick={() => go('home')}>Назад</Button>
    </Div>
  </Panel>
);

export default Pc;
