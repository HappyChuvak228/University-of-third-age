import React from 'react';
import { Panel, PanelHeader, Group, CardGrid, ContentCard, Progress } from '@vkontakte/vkui';
import { Icon28ComputerOutline, Icon28HealthOutline, Icon28PaletteOutline, Icon28MoneyCircleOutline, Icon28BookSpreadOutline, Icon28BrainOutline, Icon28MapOutline } from '@vkontakte/icons';

const Home = ({ id, go }) => (
  <Panel id={id}>
    <PanelHeader>Образовательный портал</PanelHeader>
    <Group>
      <CardGrid size="m">
        <ContentCard onClick={() => go('pc')} header="Компьютерная грамотность" caption="Научись уверенно пользоваться ПК и интернетом" before={<Icon28ComputerOutline />}>
          <Progress value={60} />
        </ContentCard>
        <ContentCard onClick={() => go('health')} header="Здоровье" caption="Как сохранить активность и хорошее самочувствие" before={<Icon28HealthOutline />}>
          <Progress value={30} />
        </ContentCard>
        <ContentCard onClick={() => go('art')} header="Искусствоведение" caption="Погружение в мир искусства" before={<Icon28PaletteOutline />}>
          <Progress value={10} />
        </ContentCard>
        <ContentCard onClick={() => go('finance')} header="Финансовая грамотность" caption="Управление деньгами и защита от мошенников" before={<Icon28MoneyCircleOutline />}>
          <Progress value={45} />
        </ContentCard>
        <ContentCard onClick={() => go('law')} header="Юридическая грамотность" caption="Ваши права и социальные гарантии" before={<Icon28BookSpreadOutline />}>
          <Progress value={25} />
        </ContentCard>
        <ContentCard onClick={() => go('psychology')} header="Психология" caption="Эмоциональное здоровье" before={<Icon28BrainOutline />}>
          <Progress value={70} />
        </ContentCard>
        <ContentCard onClick={() => go('local')} header="Краеведение" caption="История и культура родного края" before={<Icon28MapOutline />}>
          <Progress value={50} />
        </ContentCard>
      </CardGrid>
    </Group>
  </Panel>
);

export default Home;
