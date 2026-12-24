import { cn } from '../utils/cn'

export function AmbientBackdrop({ variant = 'hero', className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none',
        className
      )}
    >
      {variant === 'hero' && (
        <>
          <div
            className="ambient-orb-a absolute -top-28 -right-24 h-[26rem] w-[26rem] rounded-full opacity-[0.16] blur-[90px] sm:h-[34rem] sm:w-[34rem]"
            style={{
              background:
                'radial-gradient(circle, rgba(124,92,255,0.85) 0%, rgba(124,92,255,0) 70%)',
            }}
          />
          <div
            className="ambient-orb-b absolute -bottom-32 -left-24 hidden h-[24rem] w-[24rem] rounded-full opacity-[0.11] blur-[100px] sm:block"
            style={{
              background:
                'radial-gradient(circle, rgba(91,60,224,0.8) 0%, rgba(14,14,17,0) 72%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,14,17,0) 0%, rgba(14,14,17,0.35) 100%)',
            }}
          />
        </>
      )}

      {variant === 'section' && (
        <div
          className="ambient-orb-b absolute -top-24 left-1/3 h-[22rem] w-[22rem] rounded-full opacity-[0.09] blur-[95px]"
          style={{
            background:
              'radial-gradient(circle, rgba(124,92,255,0.75) 0%, rgba(14,14,17,0) 70%)',
          }}
        />
      )}

      {variant === 'cta' && (
        <div
          className="ambient-orb-a absolute -top-20 -right-16 h-[20rem] w-[20rem] rounded-full opacity-[0.18] blur-[80px]"
          style={{
            background:
              'radial-gradient(circle, rgba(124,92,255,0.8) 0%, rgba(22,22,27,0) 72%)',
          }}
        />
      )}

      <div className="bg-grain absolute inset-0" />
    </div>
  )
}
