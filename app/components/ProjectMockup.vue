<script setup lang="ts">
defineProps<{
  type: 'b2b-platform' | 'taxi-bot' | 'ai-requests'
  title: string
}>()
</script>

<template>
  <div class="mock" role="img" :aria-label="`Интерфейс проекта: ${title}`">
    <!-- B2B platform -->
    <div v-if="type === 'b2b-platform'" class="mock__frame">
      <div class="mock__bar">
        <span /><span /><span />
        <p>B2B Platform · Orders</p>
      </div>
      <div class="mock__b2b">
        <aside>
          <div class="nav active">Заказы</div>
          <div class="nav">Каталог</div>
          <div class="nav">Документы</div>
          <div class="nav">Оплаты</div>
        </aside>
        <div class="mock__b2b-main">
          <div class="stats">
            <div class="stat">
              <span>Активные</span>
              <strong>128</strong>
            </div>
            <div class="stat warn">
              <span>Документы</span>
              <strong>14</strong>
            </div>
            <div class="stat ok">
              <span>Оплачено</span>
              <strong>2.4 млн ₽</strong>
            </div>
          </div>
          <div class="rows">
            <div class="row">
              <span>#10482 · ООО «Север»</span>
              <em class="tag ok">Оплачен</em>
              <b>148 000 ₽</b>
            </div>
            <div class="row">
              <span>#10481 · ИП Ковалёв</span>
              <em class="tag warn">Документы</em>
              <b>62 400 ₽</b>
            </div>
            <div class="row">
              <span>#10480 · ТД «Вектор»</span>
              <em class="tag progress">Сборка</em>
              <b>91 200 ₽</b>
            </div>
            <div class="row">
              <span>#10479 · АО «Лотос»</span>
              <em class="tag ok">Оплачен</em>
              <b>214 800 ₽</b>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Taxi bot -->
    <div v-else-if="type === 'taxi-bot'" class="mock__frame mock__frame--phone">
      <div class="phone">
        <div class="phone__notch" />
        <div class="phone__head">
          <p>Taxi Bot</p>
          <strong>Оформление заказа</strong>
        </div>
        <div class="chat">
          <div class="bubble bot">
            Куда поедем? Укажите адрес подачи и назначения.
          </div>
          <div class="bubble me">ул. Ленина, 12 → аэропорт</div>
          <div class="bubble bot">
            Класс: Комфорт · ~18 мин
            <span class="price">Стоимость: 890 ₽</span>
          </div>
          <div class="actions">
            <span class="btn-like">Подтвердить</span>
            <span class="btn-like ghost">Изменить</span>
          </div>
          <div class="bubble success">
            Заявка принята. Данные переданы в рабочий процесс.
          </div>
        </div>
      </div>
    </div>

    <!-- AI requests -->
    <div v-else class="mock__frame">
      <div class="mock__bar">
        <span /><span /><span />
        <p>AI Requests · Inbox</p>
      </div>
      <div class="mock__ai">
        <div class="inbox">
          <div class="ticket active">
            <strong>Нужна консультация по тарифу</strong>
            <p>AI: приоритет высокий · предложить демо и КП</p>
            <em class="tag progress">В работе</em>
          </div>
          <div class="ticket">
            <strong>Заявка на подключение</strong>
            <p>AI: уточнить объём и срок старта</p>
            <em class="tag warn">Ожидает</em>
          </div>
          <div class="ticket">
            <strong>Повторное обращение</strong>
            <p>AI: риск потери · связаться сегодня</p>
            <em class="tag ok">Решено</em>
          </div>
        </div>
        <aside class="aside">
          <div class="panel">
            <span>Обработано</span>
            <strong>214</strong>
            <p>Потеряно −38%</p>
          </div>
          <div class="panel">
            <span>Каналы</span>
            <div class="bar"><i style="width: 62%" /></div>
            <small>Сайт 62%</small>
            <div class="bar"><i class="teal" style="width: 28%" /></div>
            <small>Telegram 28%</small>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mock {
  height: 100%;
  min-height: 280px;
  background: #0b1220;
}

.mock__frame {
  height: 100%;
  min-height: 280px;
  display: flex;
  flex-direction: column;
  background: var(--bg-elevated);
}

.mock__frame--phone {
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  background: #0b1220;
}

.mock__bar {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--border);
  background: var(--bg-soft);
}

.mock__bar span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3a4660;
}

.mock__bar p {
  margin-left: 0.45rem;
  color: var(--text-muted);
  font-size: 0.78rem;
}

.mock__b2b {
  display: grid;
  grid-template-columns: 110px 1fr;
  flex: 1;
  min-height: 0;
}

.mock__b2b aside {
  padding: 0.85rem 0.65rem;
  border-right: 1px solid var(--border);
  background: rgba(9, 15, 26, 0.45);
}

.nav {
  padding: 0.55rem 0.6rem;
  margin-bottom: 0.35rem;
  border-radius: 10px;
  color: var(--text-muted);
  font-size: 0.78rem;
  font-weight: 600;
}

.nav.active {
  background: var(--accent-soft);
  color: var(--text);
}

.mock__b2b-main {
  padding: 0.9rem;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.stat {
  padding: 0.65rem 0.7rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.02);
}

.stat span,
.panel span,
.ticket p,
.aside small {
  display: block;
  color: var(--text-muted);
  font-size: 0.7rem;
}

.stat strong,
.panel strong {
  display: block;
  margin-top: 0.2rem;
  font-size: 1rem;
}

.stat.ok,
.panel {
  border-color: rgba(34, 199, 168, 0.28);
  background: var(--success-soft);
}

.stat.warn {
  border-color: rgba(242, 184, 75, 0.28);
  background: rgba(242, 184, 75, 0.1);
}

.rows {
  display: grid;
  gap: 0.4rem;
}

.row,
.ticket {
  display: grid;
  gap: 0.35rem;
  padding: 0.65rem 0.75rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid transparent;
}

.row {
  grid-template-columns: 1.4fr auto auto;
  align-items: center;
  font-size: 0.78rem;
}

.row b {
  font-weight: 650;
  text-align: right;
}

.tag {
  display: inline-flex;
  width: fit-content;
  padding: 0.12rem 0.45rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-style: normal;
  font-weight: 650;
}

.tag.ok {
  color: var(--success);
  background: var(--success-soft);
}

.tag.warn {
  color: var(--warn);
  background: rgba(242, 184, 75, 0.14);
}

.tag.progress {
  color: var(--accent);
  background: var(--accent-soft);
}

.phone {
  width: min(100%, 280px);
  border-radius: 28px;
  border: 1px solid var(--border-strong);
  background: #0f1726;
  overflow: hidden;
  box-shadow: var(--shadow);
}

.phone__notch {
  width: 88px;
  height: 10px;
  margin: 10px auto 0;
  border-radius: 999px;
  background: #2a364c;
}

.phone__head {
  padding: 0.85rem 1rem 0.65rem;
  border-bottom: 1px solid var(--border);
}

.phone__head p {
  color: var(--text-muted);
  font-size: 0.75rem;
}

.phone__head strong {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.95rem;
}

.chat {
  display: grid;
  gap: 0.55rem;
  padding: 0.9rem;
}

.bubble {
  max-width: 92%;
  padding: 0.7rem 0.8rem;
  border-radius: 14px;
  font-size: 0.8rem;
  line-height: 1.4;
}

.bubble.bot {
  background: #162235;
  border: 1px solid var(--border);
}

.bubble.me {
  justify-self: end;
  background: var(--accent-soft);
  border: 1px solid rgba(47, 128, 237, 0.35);
}

.bubble.success {
  background: var(--success-soft);
  border: 1px solid rgba(34, 199, 168, 0.35);
  color: var(--success);
  font-weight: 600;
}

.price {
  display: block;
  margin-top: 0.35rem;
  color: var(--success);
  font-weight: 650;
}

.actions {
  display: flex;
  gap: 0.45rem;
}

.btn-like {
  padding: 0.45rem 0.7rem;
  border-radius: 10px;
  background: var(--accent);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
}

.btn-like.ghost {
  background: transparent;
  border: 1px solid var(--border-strong);
  color: var(--text-muted);
}

.mock__ai {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 0.75rem;
  padding: 0.9rem;
  flex: 1;
}

.inbox {
  display: grid;
  gap: 0.45rem;
  align-content: start;
}

.ticket.active {
  border-color: rgba(47, 128, 237, 0.4);
  background: rgba(47, 128, 237, 0.08);
}

.ticket strong {
  font-size: 0.82rem;
}

.ticket p {
  margin: 0.2rem 0 0.35rem;
}

.aside {
  display: grid;
  gap: 0.55rem;
  align-content: start;
}

.panel {
  padding: 0.8rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.02);
}

.panel strong {
  font-size: 1.35rem;
}

.panel p {
  margin-top: 0.35rem;
  color: var(--success);
  font-size: 0.8rem;
  font-weight: 650;
}

.bar {
  height: 8px;
  margin: 0.55rem 0 0.25rem;
  border-radius: 999px;
  background: #162235;
  overflow: hidden;
}

.bar i {
  display: block;
  height: 100%;
  background: var(--accent);
  border-radius: inherit;
}

.bar i.teal {
  background: var(--success);
}

@media (max-width: 560px) {
  .mock__b2b {
    grid-template-columns: 1fr;
  }

  .mock__b2b aside {
    display: flex;
    gap: 0.35rem;
    border-right: 0;
    border-bottom: 1px solid var(--border);
    overflow-x: auto;
  }

  .nav {
    white-space: nowrap;
    margin-bottom: 0;
  }

  .row {
    grid-template-columns: 1fr;
  }

  .mock__ai {
    grid-template-columns: 1fr;
  }

  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
