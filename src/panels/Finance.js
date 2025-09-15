import React from 'react';
import { Panel, PanelHeader, Group, Header, Div, Button } from '@vkontakte/vkui';

const Finance = ({ id, go }) => (
  <Panel id={id}>
    <PanelHeader>Финансовая грамотность</PanelHeader>
    <Group header={<Header mode="secondary">Введение</Header>}>
      <Div>Как вести бюджет, отличать надежные инвестиции от мошеннических схем и грамотно пользоваться банковскими продуктами.</Div>
    </Group>
    <Div>
      <Button mode="secondary" size="m" onClick={() => go('home')}>Назад</Button>
    </Div>
  </Panel>
);

export default Finance;
