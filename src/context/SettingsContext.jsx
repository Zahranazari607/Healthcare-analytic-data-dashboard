import { createContext, useReducer, useContext, useMemo, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';
import { prefixer } from 'stylis';

const SettingsContext = createContext();

export const themeConfigs = {
  'default': { name: 'Default Blue', mode: 'light', primary: '#1976d2' },
  'default-dark': { name: 'Default Blue (Dark)', mode: 'dark', primary: '#90caf9' },
  'pink-white': { name: 'Pink & White', mode: 'light', primary: '#e91e63' },
  'pink-black': { name: 'Pink & Black', mode: 'dark', primary: '#e91e63' },
  'green-white': { name: 'Green & White', mode: 'light', primary: '#4caf50' },
  'green-black': { name: 'Green & Black', mode: 'dark', primary: '#4caf50' },
  'purple-white': { name: 'Light Purple & White', mode: 'light', primary: '#9c27b0' },
  'purple-black': { name: 'Purple & Black', mode: 'dark', primary: '#7b1fa2' },
  'yellow-purple': { name: 'Yellow & Purple', mode: 'dark', primary: '#ffeb3b' },
  'indigo-pink': { name: 'Indigo & Pink', mode: 'dark', primary: '#3f51b5' },
};

const translations = {
  en: {
    dashboard: 'Medical Dashboard', login: 'Login', home: 'Home', analytics: 'Analytics', settings: 'Settings',
    medicalRecordForm: 'Medical Record Form', patientList: 'Patient List',
    patientName: 'Patient Name', visitDate: 'Visit Date', seizureFreq: 'Seizures/Week',
    systolic: 'Systolic', diastolic: 'Diastolic', save: 'Save', delete: 'Delete', edit: 'Edit',
    selectDisease: 'Select Disease', hypertension: 'Hypertension', epilepsy: 'Epilepsy',
    search: 'Search...', all: 'All', saveToDb: 'Save to Database', back: 'Back',
    highRisk: 'High Risk', avgSystolic: 'Avg Systolic', avgDiastolic: 'Avg Diastolic', 
    totalSeizures: 'Total Seizures', warning: 'High Risk Patients', 
    noRisk: 'No high-risk patients found.', darkMode: 'Dark Mode', viewMode: 'Display Mode',
    grid: 'Grid', list: 'List', age: 'Age', gender: 'Gender', phone: 'Phone',
    male: 'Male', female: 'Female', selectGender: 'Select Gender', na: 'N/A', phoneNumber: 'Phone Number',
    theme: 'Theme'
  },
  fa: {
    dashboard: 'داشبورد پزشکی', login: 'ورود', home: 'خانه', analytics: 'آنالیز', settings: 'تنظیمات',
    medicalRecordForm: 'فرم ثبت پرونده پزشکی', patientList: 'لیست بیماران',
    patientName: 'نام بیمار', visitDate: 'تاریخ ویزیت', seizureFreq: 'تعداد تشنج در هفته',
    systolic: 'سیستولیک', diastolic: 'دیاستولیک', save: 'ذخیره', delete: 'حذف', edit: 'ویرایش',
    selectDisease: 'انتخاب نوع بیماری', hypertension: 'فشار خون', epilepsy: 'صرع',
    search: 'جستجو...', all: 'همه', saveToDb: 'ثبت در دیتابیس', back: 'بازگشت',
    highRisk: 'پرخطر', avgSystolic: 'میانگین سیستولیک', avgDiastolic: 'میانگین دیاستولیک',
    totalSeizures: 'مجموع تشنج‌ها', warning: 'بیماران نیازمند پیگیری',
    noRisk: 'بیمار پرخطر یافت نشد.', darkMode: 'حالت تاریک', viewMode: 'نحوه نمایش',
    grid: 'جدولی', list: 'لیستی', age: 'سن', gender: 'جنسیت', phone: 'تلفن',
    male: 'مرد', female: 'زن', selectGender: 'انتخاب جنسیت', na: 'ناموجود', phoneNumber: 'شماره تماس',
    theme: 'تم برنامه'
  },
  ps: {
    dashboard: 'طبي ډشبورډ', login: 'ننوتل', home: 'کور', analytics: 'شننه', settings: 'تنظیمات',
    medicalRecordForm: 'د طبي ریکارډ فورمه', patientList: 'د ناروغانو لیست',
    patientName: 'د ناروغ نوم', visitDate: 'د لیدنې نیټه', seizureFreq: 'په اونۍ کې د تشنج شمیر',
    systolic: 'سیستولیک', diastolic: 'دیاستولیک', save: 'خوندي کول', delete: 'حذف', edit: 'بدلون',
    selectDisease: 'د ناروغۍ ډول غوره کړئ', hypertension: 'لوړ فشار', epilepsy: 'صرع',
    search: 'لټون...', all: 'ټول', saveToDb: 'په ډیټابیس کې ثبت کړئ', back: 'بیرته',
    highRisk: 'لوړ خطر', avgSystolic: 'اوسط سیستولیک', avgDiastolic: 'اوسط دیاستولیک',
    totalSeizures: 'ټول تشنجونه', warning: 'د لوړ خطر ناروغان',
    noRisk: 'د لوړ خطر ناروغان ونه موندل شول.', darkMode: 'توره بڼه', viewMode: 'د نندارې بڼه',
    grid: 'گرډ', list: 'فهرست', age: 'عمر', gender: 'جنسیت', phone: 'تلیفون',
    male: 'نارینه', female: 'ښځینه', selectGender: 'جنسیت انتخاب کړئ', na: 'نشته', phoneNumber: 'د تلیفون شمیره',
    theme: 'تم'
  }
};

const initialState = { language: 'en', theme: 'default', viewMode: 'list' };

const settingsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LANGUAGE': return { ...state, language: action.payload };
    case 'SET_THEME': return { ...state, theme: action.payload };
    case 'SET_VIEW_MODE': return { ...state, viewMode: action.payload };
    
    case 'TOGGLE_THEME': 
      const toggleMap = {
        'default': 'default-dark',
        'default-dark': 'default',
        'pink-white': 'pink-black',
        'pink-black': 'pink-white',
        'green-white': 'green-black',
        'green-black': 'green-white',
        'purple-white': 'purple-black',
        'purple-black': 'purple-white',
        'yellow-purple': 'pink-white', 
        'indigo-pink': 'pink-white'
      };
      const nextTheme = toggleMap[state.theme] || 'default-dark';
      return { ...state, theme: nextTheme };
      
    default: return state;
  }
};

export const SettingsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(settingsReducer, initialState);
  const isRtl = state.language !== 'en';

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [isRtl]);

  const cacheRtl = useMemo(() => createCache({ key: 'muirtl', stylisPlugins: [prefixer, rtlPlugin] }), []);
  const cacheLtr = useMemo(() => createCache({ key: 'muiltr' }), []);

  const theme = useMemo(() => {
    const config = themeConfigs[state.theme] || themeConfigs['default'];
    return createTheme({
      direction: isRtl ? 'rtl' : 'ltr',
      palette: { 
        mode: config.mode,
        primary: { main: config.primary }
      },
      typography: { fontFamily: 'inherit' }
    });
  }, [state.theme, isRtl]);

  const t = (key) => translations[state.language][key] || key;

  return (
    <SettingsContext.Provider value={{ settings: state, dispatch, t }}>
      <CacheProvider value={isRtl ? cacheRtl : cacheLtr}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </CacheProvider>
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);