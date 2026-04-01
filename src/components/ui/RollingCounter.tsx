import { motion, useSpring, useTransform, MotionValue } from 'framer-motion';
import { useEffect } from 'react';
import './RollingCounter.css';

interface NumberProps {
  mv: MotionValue<number>;
  number: number;
  height: number;
}

function NumberDigit({ mv, number, height }: NumberProps) {
  let y = useTransform(mv, (latest) => {
    let placeValue = latest % 10;
    let offset = (10 + number - placeValue) % 10;
    let memo = offset * height;
    if (offset > 5) {
      memo -= 10 * height;
    }
    return memo;
  });
  return (
    <motion.span className="counter-number" style={{ y, height }}>
      {number}
    </motion.span>
  );
}

function normalizeNearInteger(num: number) {
  const nearest = Math.round(num);
  const tolerance = 1e-9 * Math.max(1, Math.abs(num));
  return Math.abs(num - nearest) < tolerance ? nearest : num;
}

function getValueRoundedToPlace(value: number, place: number) {
  const scaled = value / place;
  return Math.floor(normalizeNearInteger(scaled));
}

interface DigitProps {
  place: number | string;
  value: number;
  height: number;
  digitStyle?: React.CSSProperties;
}

function Digit({ place, value, height, digitStyle }: DigitProps) {
  const isSeparator = place === '.' || place === ',';
  const isDecimal = place === '.';
  const valueRoundedToPlace = isSeparator ? 0 : getValueRoundedToPlace(value, place as number);
  const animatedValue = useSpring(valueRoundedToPlace, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (!isSeparator) {
      animatedValue.set(valueRoundedToPlace);
    }
  }, [animatedValue, valueRoundedToPlace, isSeparator]);

  if (isSeparator) {
    return (
      <span className="counter-digit" style={{ height, ...digitStyle, width: 'fit-content' }}>
        {place}
      </span>
    );
  }

  return (
    <span className="counter-digit" style={{ height, ...digitStyle, overflow: 'hidden' }}>
      {Array.from({ length: 10 }, (_, i) => (
        <NumberDigit key={i} mv={animatedValue} number={i} height={height} />
      ))}
    </span>
  );
}

interface RollingCounterProps {
  value: number;
  fontSize?: number;
  padding?: number;
  places?: (number | string)[];
  gap?: number;
  borderRadius?: number;
  horizontalPadding?: number;
  textColor?: string;
  fontWeight?: string | number;
  containerStyle?: React.CSSProperties;
  counterStyle?: React.CSSProperties;
  digitStyle?: React.CSSProperties;
  gradientHeight?: number;
  gradientFrom?: string;
  gradientTo?: string;
  topGradientStyle?: React.CSSProperties;
  bottomGradientStyle?: React.CSSProperties;
  className?: string;
}

export default function RollingCounter({
  value,
  fontSize = 40,
  padding = 0,
  places,
  gap = 0,
  borderRadius = 4,
  horizontalPadding = 0,
  textColor = 'inherit',
  fontWeight = 'inherit',
  containerStyle,
  counterStyle,
  digitStyle,
  gradientHeight = 16,
  gradientFrom = 'transparent',
  gradientTo = 'transparent',
  topGradientStyle,
  bottomGradientStyle,
  className = ""
}: RollingCounterProps) {
  const height = fontSize + padding;
  
  const internalPlaces = places || [...value.toString()].map((ch, i, a) => {
    if (ch === '.') {
      return '.';
    } else if (ch === ',') {
      return ',';
    } else {
      const dotIndex = a.indexOf('.');
      const cleanedA = a.filter(c => c !== ',');
      const commaCountBefore = a.slice(0, i).filter(c => c === ',').length;
      const adjustedI = i - commaCountBefore;
      
      if (dotIndex === -1) {
        return 10 ** (cleanedA.length - adjustedI - 1);
      } else {
        const cleanedDotIndex = cleanedA.indexOf('.');
        if (adjustedI < cleanedDotIndex) {
          return 10 ** (cleanedDotIndex - adjustedI - 1);
        } else {
          return 10 ** (-(adjustedI - cleanedDotIndex));
        }
      }
    }
  });

  const defaultCounterStyle = {
    fontSize,
    gap: gap,
    borderRadius: borderRadius,
    paddingLeft: horizontalPadding,
    paddingRight: horizontalPadding,
    color: textColor,
    fontWeight: fontWeight
  };

  const defaultTopGradientStyle = {
    height: gradientHeight,
    background: `linear-gradient(to bottom, ${gradientFrom}, ${gradientTo})`
  };
  
  const defaultBottomGradientStyle = {
    height: gradientHeight,
    background: `linear-gradient(to top, ${gradientFrom}, ${gradientTo})`
  };

  return (
    <span className={`counter-container ${className}`} style={{ ...containerStyle, height }}>
      <span className="counter-counter" style={{ ...defaultCounterStyle, ...counterStyle }}>
        {internalPlaces.map((place, idx) => (
          <Digit key={idx} place={place} value={value} height={height} digitStyle={digitStyle} />
        ))}
      </span>
      <span className="gradient-container">
        <span className="top-gradient" style={topGradientStyle || defaultTopGradientStyle}></span>
        <span
          className="bottom-gradient"
          style={bottomGradientStyle || defaultBottomGradientStyle}
        ></span>
      </span>
    </span>
  );
}
