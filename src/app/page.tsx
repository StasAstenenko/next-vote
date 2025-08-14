import Link from 'next/link';

export default function Home() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6'>
      <main className='bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg p-10 flex flex-col gap-6 w-full max-w-sm text-center'>
        <h1 className='text-3xl font-bold text-white'>Вітаємо!</h1>
        <p className='text-white/80'>Оберіть дію, щоб продовжити</p>

        <Link
          href='/login'
          className='w-full px-6 py-3 text-lg font-semibold text-indigo-700 bg-white rounded-xl shadow hover:bg-indigo-50 transition'
        >
          Логін
        </Link>
        <Link
          href='/register'
          className='w-full px-6 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-xl shadow hover:bg-indigo-700 transition'
        >
          Реєстрація
        </Link>
        <Link
          href='/public'
          className='w-full px-6 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-xl shadow hover:bg-indigo-700 transition'
        >
          Увійти без логіну
        </Link>
      </main>
    </div>
  );
}
