export const REQUIRED_FIREBASE_ENV = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
];

/** Corta el build si falta la configuración o quedó el texto de los .env.example. */
export function assertFirebaseEnv(env: Record<string, string | undefined>): void {
  const invalid = REQUIRED_FIREBASE_ENV.filter((key) => {
    const value = env[key]?.trim();
    return !value || /^your[-_]/i.test(value);
  });
  if (invalid.length > 0) {
    throw new Error(
      `Falta la configuración de Firebase: ${invalid.join(', ')}. Cargala en .env.production.local (ver ENV-CONVENTION.md).`,
    );
  }
}
