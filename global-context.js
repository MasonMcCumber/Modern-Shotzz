
import { createContext, useMemo, useContext, useState, useEffect } from 'react'
import { useLocale } from "next-intl";

const company = {"companyName":"","companyAddress":"","companyCity":"","companyState":"","companyZip":"","companyCountry":"","companyVat":"","companyRegNumber":"","companyEmail":"","companyPhone":"","companyWebsite":""};
const localizedNames = {};

const GlobalContext = createContext(null)

export const GlobalProvider = ({ initialLocales, children }) => {
  const localeValue = useLocale()
  const [locales, setLocales] = useState(initialLocales ?? [{"name":"English","short":"en"}])
  const localizedLocales = useMemo(() => {
    if (!locales) {
      return locales
    }
    return locales.map((entry) => ({
      ...entry,
      localizedName: (localizedNames[entry.short] || {})[localeValue] || entry.name,
    }))
  }, [locales, localeValue])
  const [chosenLocale, setLocale] = useState(null)
  useEffect(() => {
    setLocale(null)
  }, [localeValue])
  const locale = useMemo(() => {
    if (chosenLocale) {
      return chosenLocale
    }
    const all = localizedLocales || []
    return (
      all.find((el) => el.short === localeValue) ||
      all.find((el) => el.short === "en")
    )
  }, [chosenLocale, localizedLocales, localeValue])

  const value = useMemo(() => {
    return {
      locales: localizedLocales,
      locale,
      company,
      setLocales,
      setLocale,
    }
  }, [localizedLocales, locale])

  return (
    <GlobalContext.Provider value={value}>
      {children}
    </GlobalContext.Provider>
  )
}

export const useGlobalContext = () => {
  const context = useContext(GlobalContext)
  if (!context) {
    throw new Error('useGlobalContext must be used within a GlobalProvider')
  }

  return {
    ...context
  }
}
