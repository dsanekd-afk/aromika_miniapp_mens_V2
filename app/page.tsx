'use client';
import Script from 'next/script';
import Image from 'next/image';
import './globals.css';
import { useState } from 'react';

type Size = { label: string; price: number };
type Product = { name: string; subtitle: string; gender: 'Мужской аромат'; img: string; sizes: Size[] };
type Item = { name: string; size: string; price: number };

const COMMON_SIZES: Size[] = [
  { label: '10 мл', price: 600 },
  { label: '20 мл', price: 1100 },
  { label: '30 мл', price: 1500 },
  { label: '50 мл', price: 2400 },
  { label: 'Ароматизатор 6 мл', price: 450 },
  { label: 'Диффузор 50 мл', price: 1900 },
];

const PRODUCTS: Product[] = [
  { name: 'Giorgio Armani / CODE', subtitle: 'Восточные фужерные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Giorgio Armani / Stronger With You Leather', subtitle: 'Кожаные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Mercedes-Benz / Club Black', subtitle: 'Восточные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Nasomatto / Black Afgano', subtitle: 'Древесные фужерные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Paco Rabanne / One Million', subtitle: 'Древесные пряные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Paco Rabanne / Ultraviolet Man', subtitle: 'Восточные древесные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Versace / Eros', subtitle: 'Фужерные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Viktor&Rolf / Spicebomb', subtitle: 'Древесные пряные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Creed / Aventus', subtitle: 'Шипровые фруктовые · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Parfums de Marly / Althaïr', subtitle: 'Восточные гурманские · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Parfums de Marly / Pegasus', subtitle: 'Восточные фужерные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Jean Paul Gaultier / Le Male Elixir', subtitle: 'Восточные фужерные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
  { name: 'Louis Vuitton / Imagination', subtitle: 'Цитрусовые фужерные · Мужской аромат', gender: 'Мужской аромат', img: '/assets/logo.png', sizes: COMMON_SIZES },
];

declare global { interface Window { Telegram: any; } }

export default function Page() {
  const [cart, setCart] = useState<Item[]>([]);
  const [selected, setSelected] = useState<Record<string, { size: string; price: number }>>({});
  const [visible, setVisible] = useState(6);

  const tg = typeof window !== 'undefined' ? window.Telegram?.WebApp : null;

  const addToCart = (p: Product) => {
    const sel = selected[p.name];
    if (!sel) { alert('Выберите объём'); return; }
    const newCart = [...cart, { name: p.name, size: sel.size, price: sel.price }];
    setCart(newCart);
    if (tg) {
      tg.MainButton.setText(`Оформить заказ (${newCart.length})`);
      tg.MainButton.show();
      tg.MainButton.onClick(() => openCheckout());
    }
  };

  const chooseSize = (p: Product, s: Size, e: any) => {
    setSelected(prev => ({ ...prev, [p.name]: { size: s.label, price: s.price } }));
    const parent = e.currentTarget.parentElement;
    if (parent) {
      Array.from(parent.querySelectorAll('button')).forEach((b: any) => b.classList.remove('active'));
    }
    e.currentTarget.classList.add('active');
  };

  const openCheckout = () => {
    document.getElementById('checkoutForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  const submitOrder = async (e: any) => {
    e.preventDefault();
    const name = (document.getElementById('name') as HTMLInputElement).value.trim();
    const phone = (document.getElementById('phone') as HTMLInputElement).value.trim();
    if (!name || !phone) return alert('Заполните имя и телефон');

    const userId = tg?.initDataUnsafe?.user?.id || null;

    const res = await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart, name, phone, userId }),
    });
    const data = await res.json();
    if (data.ok) {
      const s = document.getElementById('success');
      if (s) s.style.display = 'block';
      if (tg) {
        tg.showAlert('Заказ отправлен');
        tg.close();
      }
    } else {
      alert('Ошибка отправки заказа. Попробуйте ещё раз.');
    }
  };

  return (
    <>
      <Script src="https://telegram.org/js/telegram-web-app.js" strategy="afterInteractive" />
      <header>
        <Image src="/assets/logo.png" alt="Aromika_Perfume" width={120} height={32} />
        <div className="header-title">Aromika_Perfume — Мужские ароматы</div>
      </header>

      <div className="container">
        <div className="grid">
          {PRODUCTS.slice(0, visible).map((p) => (
            <div key={p.name} className="card">
              <img src={p.img} alt={p.name} />
              <div>
                <div className="title">{p.name}</div>
                <div className="subtitle">{p.subtitle}</div>
              </div>
              <div className="sizes">
                {p.sizes.map((s) => (
                  <button
                    key={s.label}
                    className="size"
                    onClick={(e) => chooseSize(p, s, e)}
                  >
                    {s.label} — {s.price} ₽
                  </button>
                ))}
              </div>
              <button className="add" onClick={() => addToCart(p)}>Добавить в заказ</button>
            </div>
          ))}
        </div>

        {visible < PRODUCTS.length && (
          <button className="showmore" onClick={() => setVisible(v => v + 6)}>Показать ещё</button>
        )}

        <form id="checkoutForm" className="form" onSubmit={submitOrder}>
          <div className="title">Оформление заказа</div>
          <input id="name" className="input" placeholder="Ваше имя" />
          <input id="phone" className="input" placeholder="+7 9XX XXX-XX-XX" />
          <button className="add" type="submit">Отправить заказ</button>
          <div id="success" className="success">Заявка отправлена</div>
        </form>
      </div>
    </>
  );
}
