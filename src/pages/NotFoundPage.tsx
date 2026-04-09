import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-edge-void flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-display text-[20vw] text-edge-cyan leading-none">404</h1>
        <p className="font-mono text-edge-ghost mt-4">PAGE NOT FOUND</p>
        <p className="font-mono text-sm text-edge-ghost/60 mt-2">
          THE PAGE YOU&apos;RE LOOKING FOR DOESN&apos;T EXIST.
        </p>
        <Link 
          to="/" 
          className="inline-block mt-8 btn-cyber"
        >
          RETURN HOME
        </Link>
      </div>
    </div>
  );
}
