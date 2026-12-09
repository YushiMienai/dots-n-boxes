export const CityCircleBackground = () => {
  return (
    <div className='pointer-events-none fixed -bottom-24 -right-24 z-0 h-[620px] w-[620px] select-none opacity-65 sm:h-[740px] sm:w-[740px]'>
      <svg
        viewBox='0 0 800 800'
        fill='none'
        xmlns='http://w3.org'
        className='h-full w-full'
      >
        <defs>
          <clipPath id='city-circle-clip'>
            <circle cx='400' cy='400' r='400' />
          </clipPath>
        </defs>

        <g clipPath='url(#city-circle-clip)'>
          {/* Светло-жёлтое небо */}
          <rect width='800' height='800' fill='#FFF9C4' />

          {/* Облака */}
          <g fill='#FDE68A'>
            {/* Верхнее облако */}
            <path d='M380 115 h110 a18 18 0 0 0 0 -36 h-12 a24 24 0 0 0 -46 -6 a20 20 0 0 0 -34 10 h-18 a16 16 0 0 0 0 32 z' />
            {/* Левое крупное облако */}
            <path d='M110 190 h155 a22 22 0 0 0 0 -44 h-16 a32 32 0 0 0 -60 -8 a26 26 0 0 0 -45 14 h-34 a19 19 0 0 0 0 38 z' />
            {/* Правое крупное облако */}
            <path d='M480 205 h160 a20 20 0 0 0 0 -40 h-20 a28 28 0 0 0 -54 -6 a22 22 0 0 0 -42 12 h-44 a17 17 0 0 0 0 34 z' />
            {/* Мелкие облака */}
            <path d='M255 245 h55 a11 11 0 0 0 0 -22 h-8 a15 15 0 0 0 -28 -2 a12 12 0 0 0 -19 24 z' />
            <path d='M650 275 h65 a12 12 0 0 0 0 -24 h-10 a17 17 0 0 0 -32 -2 a13 13 0 0 0 -23 26 z' />
          </g>

          {/* Силуэты дальнего города (задний план) */}
          <g fill='#F8EEA2'>
            <rect x='15' y='330' width='85' height='120' />
            <polygon points='100,360 140,320 180,360' />
            <rect x='100' y='360' width='80' height='90' />
            <rect x='390' y='340' width='65' height='110' />
            <polygon points='415,340 455,305 495,340' />
            <rect x='455' y='340' width='60' height='110' />
            <rect x='660' y='325' width='120' height='125' />
            <rect x='710' y='300' width='70' height='30' />
          </g>

          {/* === ДОМ 1 (крайний слева) === */}
          <g>
            {/* Крыша */}
            <polygon points='0,365 165,365 165,410 0,410' fill='#EF6C64' />
            <rect x='0' y='410' width='165' height='10' fill='#F98A6B' />
            {/* Стена и цоколь */}
            <rect x='0' y='420' width='165' height='105' fill='#FAD4AE' />
            <rect x='0' y='525' width='165' height='25' fill='#A36B63' />
            {/* Окна */}
            {[25, 68, 111].map((x) => (
              <g key={x}>
                <rect x={x} y='445' width='32' height='54' fill='#4A7E9E' />
                <rect x={x + 4} y='449' width='24' height='20' fill='#639EC2' />
                <rect x={x + 4} y='473' width='24' height='22' fill='#639EC2' />
              </g>
            ))}
          </g>

          {/* === ДОМ 2 (высокий белый с трубами) === */}
          <g>
            {/* Трубы */}
            <rect x='222' y='265' width='18' height='35' fill='#A36B63' />
            <rect x='325' y='265' width='18' height='35' fill='#A36B63' />
            {/* Крыша */}
            <rect x='170' y='295' width='235' height='42' fill='#EF6C64' />
            <rect x='170' y='337' width='235' height='10' fill='#F98A6B' />
            {/* Стена и цоколь */}
            <rect x='170' y='347' width='235' height='178' fill='#FBF7F0' />
            <rect x='170' y='525' width='235' height='25' fill='#E59B6C' />
            {/* Окна верхний ряд */}
            {[212, 262].map((x) => (
              <g key={x}>
                <rect x={x} y='370' width='30' height='46' fill='#4A7E9E' />
                <rect x={x + 4} y='374' width='22' height='17' fill='#639EC2' />
                <rect x={x + 4} y='395' width='22' height='17' fill='#639EC2' />
              </g>
            ))}
            {/* Окна нижний ряд */}
            {[212, 262].map((x) => (
              <g key={x}>
                <rect x={x} y='445' width='30' height='54' fill='#4A7E9E' />
                <rect x={x + 4} y='449' width='22' height='20' fill='#639EC2' />
                <rect x={x + 4} y='473' width='22' height='22' fill='#639EC2' />
              </g>
            ))}
          </g>

          {/* === ДОМ 4 (правый бежевый трёхэтажный/двухрядный) === */}
          <g>
            {/* Трапециевидная крыша */}
            <polygon points='512,310 645,310 672,365 485,365' fill='#EF6C64' />
            <rect x='485' y='365' width='187' height='10' fill='#F98A6B' />
            {/* Стена и цоколь */}
            <rect x='485' y='375' width='187' height='150' fill='#F7CFA6' />
            <rect x='485' y='525' width='187' height='25' fill='#A36B63' />
            {/* Окна 2 ряда по 3 окна */}
            {[508, 558, 608].map((x) => (
              <g key={x}>
                <rect x={x} y='395' width='30' height='42' fill='#4A7E9E' />
                <rect x={x + 4} y='399' width='22' height='15' fill='#639EC2' />
                <rect x={x + 4} y='418' width='22' height='15' fill='#639EC2' />

                <rect x={x} y='452' width='30' height='48' fill='#4A7E9E' />
                <rect x={x + 4} y='456' width='22' height='18' fill='#639EC2' />
                <rect x={x + 4} y='478' width='22' height='18' fill='#639EC2' />
              </g>
            ))}
          </g>

          {/* === ДОМ 3 (центральный передний с треугольной крышей) === */}
          <g>
            <polygon points='398,358 502,422 294,422' fill='#EF6C64' />
            <rect x='294' y='422' width='208' height='10' fill='#F98A6B' />
            <rect x='308' y='432' width='180' height='102' fill='#FBF7F0' />
            <rect x='308' y='534' width='180' height='16' fill='#E5D9CE' />
            {[348, 412].map((x) => (
              <g key={x}>
                <rect x={x} y='452' width='34' height='54' fill='#4A7E9E' />
                <rect x={x + 4} y='456' width='26' height='20' fill='#639EC2' />
                <rect x={x + 4} y='480' width='26' height='22' fill='#639EC2' />
              </g>
            ))}
          </g>

          {/* === ДОМ 5 (крайний справа) === */}
          <g>
            <rect x='672' y='402' width='18' height='25' fill='#EF6C64' />
            <rect x='672' y='418' width='128' height='36' fill='#EF6C64' />
            <rect x='672' y='454' width='128' height='9' fill='#F98A6B' />
            <rect x='672' y='463' width='128' height='71' fill='#FBF7F0' />
            <rect x='672' y='534' width='128' height='16' fill='#E5D9CE' />
            {/* Широкое окно */}
            <rect x='692' y='480' width='90' height='38' fill='#4A7E9E' />
            <rect x='696' y='484' width='39' height='30' fill='#639EC2' />
            <rect x='739' y='484' width='39' height='30' fill='#639EC2' />
          </g>

          {/* === ДЕРЕВЬЯ СЛЕВА === */}
          <g>
            {/* Высокое дерево */}
            <path d='M160 315 C185 315 198 440 198 495 C198 518 182 528 160 528 C138 528 122 518 122 495 C122 440 135 315 160 315 Z' fill='#7BC15E' />
            <path d='M160 315 C185 315 198 440 198 495 C198 518 182 528 160 528 Z' fill='#69B04E' />
            <rect x='155' y='515' width='10' height='45' fill='#8C6258' />

            {/* Дерево поменьше */}
            <path d='M214 368 C234 368 245 458 245 502 C245 520 232 528 214 528 C196 528 183 520 183 502 C183 458 194 368 214 368 Z' fill='#7BC15E' />
            <path d='M214 368 C234 368 245 458 245 502 C245 520 232 528 214 528 Z' fill='#69B04E' />
            <rect x='210' y='515' width='9' height='45' fill='#8C6258' />
          </g>

          {/* === КУСТ СПРАВА === */}
          <g fill='#69B04E'>
            <path d='M408 550 C408 532 435 526 452 536 C465 516 505 516 520 534 C538 520 572 528 575 550 Z' />
          </g>

          {/* === ДОРОГА И ЗЕМЛЯ ВНИЗУ === */}
          <rect x='0' y='550' width='800' height='22' fill='#B5D16A' />
          <rect x='0' y='572' width='800' height='18' fill='#D9A875' />
          <rect x='0' y='590' width='800' height='55' fill='#C4B645' />
          <rect x='0' y='645' width='800' height='25' fill='#A8836B' />
          <rect x='0' y='670' width='800' height='130' fill='#DF9C6B' />
        </g>
      </svg>
    </div>
  )
}
