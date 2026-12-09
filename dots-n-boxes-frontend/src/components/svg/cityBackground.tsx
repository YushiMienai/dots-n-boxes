export const CityBackground = () => {
  return (
    <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden select-none'>
      <svg
        viewBox='0 0 1440 900'
        preserveAspectRatio='xMidYMax slice'
        fill='none'
        xmlns='http://w3.org'
        className='h-full w-full'
      >
        {/* Светло-жёлтое небо на весь фон */}
        <rect width='1440' height='900' fill='#FFF9C4' />

        {/* Облака */}
        <g fill='#FDE68A'>
          <path d='M160 220 h155 a22 22 0 0 0 0 -44 h-16 a32 32 0 0 0 -60 -8 a26 26 0 0 0 -45 14 h-34 a19 19 0 0 0 0 38 z' />
          <path d='M640 155 h110 a18 18 0 0 0 0 -36 h-12 a24 24 0 0 0 -46 -6 a20 20 0 0 0 -34 10 h-18 a16 16 0 0 0 0 32 z' />
          <path d='M1020 245 h160 a20 20 0 0 0 0 -40 h-20 a28 28 0 0 0 -54 -6 a22 22 0 0 0 -42 12 h-44 a17 17 0 0 0 0 34 z' />
          <path d='M420 285 h55 a11 11 0 0 0 0 -22 h-8 a15 15 0 0 0 -28 -2 a12 12 0 0 0 -19 24 z' />
          <path d='M1240 315 h65 a12 12 0 0 0 0 -24 h-10 a17 17 0 0 0 -32 -2 a13 13 0 0 0 -23 26 z' />
          <path d='M860 270 h60 a11 11 0 0 0 0 -22 h-8 a15 15 0 0 0 -28 -2 a12 12 0 0 0 -24 24 z' />
        </g>

        {/* Силуэты дальнего города (задний план по всей ширине) */}
        <g fill='#F8EEA2'>
          <rect x='0' y='460' width='140' height='160' />
          <polygon points='140,490 190,440 240,490' />
          <rect x='140' y='490' width='120' height='130' />
          <rect x='335' y='450' width='85' height='170' />
          <polygon points='420,480 460,440 500,480' />
          <rect x='420' y='480' width='80' height='140' />
          <rect x='710' y='460' width='65' height='160' />
          <polygon points='735,460 775,425 815,460' />
          <rect x='775' y='460' width='60' height='160' />
          <rect x='980' y='445' width='120' height='175' />
          <rect x='1030' y='420' width='70' height='30' />
          <polygon points='1220,475 1275,425 1330,475' />
          <rect x='1220' y='475' width='110' height='145' />
          <rect x='1330' y='450' width='110' height='170' />
        </g>

        {/* === ДОМ 0 (дополнительный слева) === */}
        <g>
          <polygon points='0,495 145,495 145,540 0,540' fill='#EF6C64' />
          <rect x='0' y='540' width='145' height='10' fill='#F98A6B' />
          <rect x='0' y='550' width='145' height='105' fill='#FBF7F0' />
          <rect x='0' y='655' width='145' height='25' fill='#E59B6C' />
          {[32, 85].map((x) => (
            <g key={x}>
              <rect x={x} y='575' width='32' height='54' fill='#4A7E9E' />
              <rect x={x + 4} y='579' width='24' height='20' fill='#639EC2' />
              <rect x={x + 4} y='603' width='24' height='22' fill='#639EC2' />
            </g>
          ))}
        </g>

        {/* === ДОМ 1 (бежевый слева) === */}
        <g>
          <polygon points='145,495 345,495 345,540 145,540' fill='#EF6C64' />
          <rect x='145' y='540' width='200' height='10' fill='#F98A6B' />
          <rect x='145' y='550' width='200' height='105' fill='#FAD4AE' />
          <rect x='145' y='655' width='200' height='25' fill='#A36B63' />
          {[175, 225, 275].map((x) => (
            <g key={x}>
              <rect x={x} y='575' width='32' height='54' fill='#4A7E9E' />
              <rect x={x + 4} y='579' width='24' height='20' fill='#639EC2' />
              <rect x={x + 4} y='603' width='24' height='22' fill='#639EC2' />
            </g>
          ))}
        </g>

        {/* === ДОМ 2 (высокий белый с трубами) === */}
        <g>
          <rect x='402' y='395' width='18' height='35' fill='#A36B63' />
          <rect x='505' y='395' width='18' height='35' fill='#A36B63' />
          <rect x='350' y='425' width='235' height='42' fill='#EF6C64' />
          <rect x='350' y='467' width='235' height='10' fill='#F98A6B' />
          <rect x='350' y='477' width='235' height='178' fill='#FBF7F0' />
          <rect x='350' y='655' width='235' height='25' fill='#E59B6C' />
          {[392, 442].map((x) => (
            <g key={x}>
              <rect x={x} y='500' width='30' height='46' fill='#4A7E9E' />
              <rect x={x + 4} y='504' width='22' height='17' fill='#639EC2' />
              <rect x={x + 4} y='525' width='22' height='17' fill='#639EC2' />
            </g>
          ))}
          {[392, 442].map((x) => (
            <g key={x}>
              <rect x={x} y='575' width='30' height='54' fill='#4A7E9E' />
              <rect x={x + 4} y='579' width='22' height='20' fill='#639EC2' />
              <rect x={x + 4} y='603' width='22' height='22' fill='#639EC2' />
            </g>
          ))}
        </g>

        {/* === ДОМ 4 (правый бежевый двухрядный) === */}
        <g>
          <polygon points='692,440 825,440 852,495 665,495' fill='#EF6C64' />
          <rect x='665' y='495' width='187' height='10' fill='#F98A6B' />
          <rect x='665' y='505' width='187' height='150' fill='#F7CFA6' />
          <rect x='665' y='655' width='187' height='25' fill='#A36B63' />
          {[688, 738, 788].map((x) => (
            <g key={x}>
              <rect x={x} y='525' width='30' height='42' fill='#4A7E9E' />
              <rect x={x + 4} y='529' width='22' height='15' fill='#639EC2' />
              <rect x={x + 4} y='548' width='22' height='15' fill='#639EC2' />

              <rect x={x} y='582' width='30' height='48' fill='#4A7E9E' />
              <rect x={x + 4} y='586' width='22' height='18' fill='#639EC2' />
              <rect x={x + 4} y='608' width='22' height='18' fill='#639EC2' />
            </g>
          ))}
        </g>

        {/* === ДОМ 3 (центральный передний с треугольной крышей) === */}
        <g>
          <polygon points='578,488 682,552 474,552' fill='#EF6C64' />
          <rect x='474' y='552' width='208' height='10' fill='#F98A6B' />
          <rect x='488' y='562' width='180' height='102' fill='#FBF7F0' />
          <rect x='488' y='664' width='180' height='16' fill='#E5D9CE' />
          {[528, 592].map((x) => (
            <g key={x}>
              <rect x={x} y='582' width='34' height='54' fill='#4A7E9E' />
              <rect x={x + 4} y='586' width='26' height='20' fill='#639EC2' />
              <rect x={x + 4} y='610' width='26' height='22' fill='#639EC2' />
            </g>
          ))}
        </g>

        {/* === ДОМ 5 (с широким окном) === */}
        <g>
          <rect x='852' y='532' width='18' height='25' fill='#EF6C64' />
          <rect x='852' y='548' width='168' height='36' fill='#EF6C64' />
          <rect x='852' y='584' width='168' height='9' fill='#F98A6B' />
          <rect x='852' y='593' width='168' height='71' fill='#FBF7F0' />
          <rect x='852' y='664' width='168' height='16' fill='#E5D9CE' />
          <rect x='882' y='610' width='105' height='38' fill='#4A7E9E' />
          <rect x='886' y='614' width='46' height='30' fill='#639EC2' />
          <rect x='936' y='614' width='46' height='30' fill='#639EC2' />
        </g>

        {/* === ДОМ 6 (дополнительный справа для широких экранов) === */}
        <g>
          <polygon points='1050,465 1230,465 1255,510 1025,510' fill='#EF6C64' />
          <rect x='1025' y='510' width='230' height='10' fill='#F98A6B' />
          <rect x='1025' y='520' width='230' height='135' fill='#FAD4AE' />
          <rect x='1025' y='655' width='230' height='25' fill='#A36B63' />
          {[1060, 1125, 1190].map((x) => (
            <g key={x}>
              <rect x={x} y='548' width='32' height='54' fill='#4A7E9E' />
              <rect x={x + 4} y='552' width='24' height='20' fill='#639EC2' />
              <rect x={x + 4} y='576' width='24' height='22' fill='#639EC2' />
            </g>
          ))}
        </g>

        {/* === ДОМ 7 (крайний правый) === */}
        <g>
          <rect x='1260' y='495' width='180' height='45' fill='#EF6C64' />
          <rect x='1260' y='540' width='180' height='10' fill='#F98A6B' />
          <rect x='1260' y='550' width='180' height='105' fill='#FBF7F0' />
          <rect x='1260' y='655' width='180' height='25' fill='#E59B6C' />
          {[1295, 1360].map((x) => (
            <g key={x}>
              <rect x={x} y='575' width='32' height='54' fill='#4A7E9E' />
              <rect x={x + 4} y='579' width='24' height='20' fill='#639EC2' />
              <rect x={x + 4} y='603' width='24' height='22' fill='#639EC2' />
            </g>
          ))}
        </g>

        {/* === ДЕРЕВЬЯ === */}
        <g>
          <path d='M340 445 C365 445 378 570 378 625 C378 648 362 658 340 658 C318 658 302 648 302 625 C302 570 315 445 340 445 Z' fill='#7BC15E' />
          <path d='M340 445 C365 445 378 570 378 625 C378 648 362 658 340 658 Z' fill='#69B04E' />
          <rect x='335' y='645' width='10' height='45' fill='#8C6258' />

          <path d='M394 498 C414 498 425 588 425 632 C425 650 412 658 394 658 C376 658 363 650 363 632 C363 588 374 498 394 498 Z' fill='#7BC15E' />
          <path d='M394 498 C414 498 425 588 425 632 C425 650 412 658 394 658 Z' fill='#69B04E' />
          <rect x='390' y='645' width='9' height='45' fill='#8C6258' />

          <path d='M1255 460 C1278 460 1290 575 1290 628 C1290 648 1275 658 1255 658 C1235 658 1220 648 1220 628 C1220 575 1232 460 1255 460 Z' fill='#7BC15E' />
          <path d='M1255 460 C1278 460 1290 575 1290 628 C1290 648 1275 658 1255 658 Z' fill='#69B04E' />
          <rect x='1250' y='645' width='10' height='45' fill='#8C6258' />
        </g>

        {/* === КУСТЫ === */}
        <g fill='#69B04E'>
          <path d='M588 680 C588 662 615 656 632 666 C645 646 685 646 700 664 C718 650 752 658 755 680 Z' />
          <path d='M990 680 C990 665 1012 660 1026 668 C1038 652 1070 652 1082 668 C1096 656 1122 662 1125 680 Z' />
        </g>

        {/* === ДОРОГА И ЗЕМЛЯ ВНИЗУ НА ВСЮ ШИРИНУ === */}
        <rect x='0' y='680' width='1440' height='22' fill='#B5D16A' />
        <rect x='0' y='702' width='1440' height='18' fill='#D9A875' />
        <rect x='0' y='720' width='1440' height='55' fill='#C4B645' />
        <rect x='0' y='775' width='1440' height='25' fill='#A8836B' />
        <rect x='0' y='800' width='1440' height='100' fill='#DF9C6B' />
      </svg>

      {/* Мягкая полупрозрачная вуаль, чтобы таблица и текст читались чётко */}
      <div className='absolute inset-0 bg-white/35 backdrop-blur-[1px]' />
    </div>
  )
}
