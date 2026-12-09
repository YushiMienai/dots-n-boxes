export const SimpleCircles = () => {

  return (
    <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden'>
      {/* === ЛЕВЫЙ ВЕРХНИЙ УГОЛ === */}
      {/* Крупный базовый круг */}
      <div className='absolute -top-48 -left-48 h-[640px] w-[640px] rounded-full bg-linear-to-br from-sky-300/35 via-blue-200/20 to-transparent' />

      {/* Смещённый круг с оттенком индиго */}
      <div className='absolute -top-24 left-36 h-[440px] w-[440px] rounded-full bg-linear-to-bl from-indigo-300/30 via-sky-200/15 to-transparent' />

      {/* Тонкое декоративное кольцо с лёгким смещением (отсылка к точкам) */}
      <div className='absolute top-12 -left-16 h-[320px] w-[320px] rounded-full border border-sky-400/25 bg-white/15 backdrop-blur-[1px]' />

      {/* Небольшой светлый акцентный круг в глубине */}
      <div className='absolute -top-10 left-20 h-[180px] w-[180px] rounded-full bg-linear-to-tr from-cyan-300/30 to-white/30' />


      {/* === ПРАВЫЙ НИЖНИЙ УГОЛ (Крупный каскад на полстраницы) === */}
      {/* Гигантский фоновый круг, задающий основной объём */}
      <div className='absolute -bottom-72 -right-56 h-[960px] w-[960px] rounded-full bg-linear-to-tl from-indigo-300/35 via-sky-200/25 to-transparent' />

      {/* Второй крупный круг, смещённый левее */}
      <div className='absolute -bottom-36 right-40 h-[620px] w-[620px] rounded-full bg-linear-to-tr from-sky-300/35 via-indigo-200/20 to-transparent' />

      {/* Пунктирное орбитальное кольцо (тонкая отсылка к игровой разметке) */}
      <div className='absolute bottom-8 right-12 h-[480px] w-[480px] rounded-full border-2 border-dashed border-indigo-400/20' />

      {/* Полупрозрачный матовый круг с белым бликом по краю */}
      <div className='absolute -bottom-20 -right-24 h-[450px] w-[450px] rounded-full border border-white/60 bg-linear-to-tl from-indigo-400/25 to-sky-200/20 backdrop-blur-[2px]' />

      {/* Малый контрастный акцентный круг сверху композиции */}
      <div className='absolute bottom-44 right-24 h-[210px] w-[210px] rounded-full bg-linear-to-br from-sky-400/25 to-indigo-400/20' />
    </div>
  )
}
