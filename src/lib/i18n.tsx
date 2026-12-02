"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Locale = "ja" | "en" | "zh-CN" | "zh-TW";
const messages = {
  ja: {
    home:"ホーム", charts:"譜面一覧", projects:"企画一覧", about:"このサイトについて", wiki:"WIKI ↗", discord:"DISCORD ↗", language:"言語",
    homeDescription:"PCCのメンバーによって製作されたPhigros Fanmadeの譜面と、コミュニティ企画を記録・共有するアーカイブ。",
    findCharts:"譜面を探す", viewProjects:"企画を見る", latestCharts:"最新の譜面", viewAll:"すべて見る", noData:"データを読み込めませんでした。ページを再読み込みしてください。",
    noCharts:"譜面はまだ登録されていません。", noProjects:"企画はまだ登録されていません。", projectDataError:"企画データを読み込めませんでした。",
    chartIntro:"登録されている譜面を検索・絞り込みできます。", searchPlaceholder:"曲名・アーティスト・製作者", allProjects:"すべての企画",
    newest:"新しい順", oldest:"古い順", titleSort:"曲名順", levelHigh:"レベルが高い順", levelLow:"レベルが低い順",
    noMatch:"該当する譜面はありません。", loadError:"データを読み込めませんでした。再読み込みしてください。", noChartFound:"譜面が見つかりません。",
    noProjectFound:"企画が見つかりません。", noProjectCharts:"この企画の譜面はまだ登録されていません。", projectIntro:"PCCの企画・イベントの譜面をまとめています。",
    participatingCharts:"参加譜面", aboutIntro:"PCC Chart Collectionは、PCCのメンバーによって制作されたPhigros Fanmadeの譜面およびコミュニティ企画を整理・紹介する公式譜面倉庫です。",
    aboutUnofficial:"本サイトはPhigros公式およびその権利者とは関係のないファンメイドのプロジェクトです。",
    aboutRights:"掲載されている譜面・音源・画像等の権利は、それぞれの制作者および権利者に帰属します。",
    allCharts:"すべての譜面", availableCharts:"収録譜面", playVideo:"プレイ動画", playVideos:"プレイ動画", filePreparing:"ファイル準備中",
    watchYoutube:"YouTubeで動画を見る ↗", charter:"譜面制作者", organizer:"主催", period:"開催期間", viewProject:"企画を見る ↗",
    loading:"読み込み中...", noCover:"画像なし", songs:"曲", chartCount:"譜面",
  },
  en: {
    home:"HOME", charts:"CHARTS", projects:"PROJECTS", about:"ABOUT", wiki:"WIKI ↗", discord:"DISCORD ↗", language:"Language",
    homeDescription:"An archive for sharing Phigros fanmade charts and community projects created by PCC members.",
    findCharts:"BROWSE CHARTS", viewProjects:"VIEW PROJECTS", latestCharts:"Latest Charts", viewAll:"VIEW ALL", noData:"Failed to load data. Please reload the page.",
    noCharts:"No charts have been added yet.", noProjects:"No projects have been added yet.", projectDataError:"Failed to load project data.",
    chartIntro:"Search and filter the charts in the collection.", searchPlaceholder:"Song, artist, or charter", allProjects:"All projects",
    newest:"Newest", oldest:"Oldest", titleSort:"Song title", levelHigh:"Highest level", levelLow:"Lowest level",
    noMatch:"No matching charts found.", loadError:"Failed to load data. Please reload.", noChartFound:"Chart not found.",
    noProjectFound:"Project not found.", noProjectCharts:"No charts have been added to this project yet.", projectIntro:"A collection of charts from PCC projects and events.",
    participatingCharts:"Participating Charts", aboutIntro:"PCC Chart Collection is an official chart archive that organizes and introduces Phigros fanmade charts and community projects created by PCC members.",
    aboutUnofficial:"This is a fanmade project and is not affiliated with Phigros or its rights holders.",
    aboutRights:"Rights to the charts, audio, images, and other materials belong to their respective creators and rights holders.",
    allCharts:"ALL CHARTS", availableCharts:"AVAILABLE CHARTS", playVideo:"PLAY VIDEO", playVideos:"PLAY VIDEOS", filePreparing:"FILE NOT AVAILABLE",
    watchYoutube:"Watch on YouTube ↗", charter:"Charter", organizer:"Organizer", period:"Period", viewProject:"VIEW PROJECT ↗",
    loading:"LOADING...", noCover:"NO COVER", songs:"songs", chartCount:"charts",
  },
  "zh-CN": {
    home:"首页", charts:"谱面列表", projects:"企划列表", about:"关于本站", wiki:"WIKI ↗", discord:"DISCORD ↗", language:"语言",
    homeDescription:"用于记录和分享由PCC成员制作的Phigros同人谱面及社区企划的档案库。",
    findCharts:"浏览谱面", viewProjects:"查看企划", latestCharts:"最新谱面", viewAll:"查看全部", noData:"无法加载数据，请刷新页面。",
    noCharts:"暂未收录谱面。", noProjects:"暂未收录企划。", projectDataError:"无法加载企划数据。",
    chartIntro:"搜索并筛选已收录的谱面。", searchPlaceholder:"曲名、艺术家或谱师", allProjects:"全部企划",
    newest:"最新优先", oldest:"最旧优先", titleSort:"按曲名排序", levelHigh:"难度从高到低", levelLow:"难度从低到高",
    noMatch:"没有符合条件的谱面。", loadError:"无法加载数据，请刷新页面。", noChartFound:"未找到谱面。",
    noProjectFound:"未找到企划。", noProjectCharts:"该企划暂未收录谱面。", projectIntro:"汇总PCC企划与活动中的谱面。",
    participatingCharts:"参与谱面", aboutIntro:"PCC Chart Collection是一个官方谱面档案库，用于整理和介绍由PCC成员制作的Phigros同人谱面及社区企划。",
    aboutUnofficial:"本网站为同人项目，与Phigros官方及其权利方没有任何关联。",
    aboutRights:"所收录谱面、音频、图片等内容的权利均归各自创作者及权利方所有。",
    allCharts:"全部谱面", availableCharts:"收录谱面", playVideo:"游玩视频", playVideos:"游玩视频", filePreparing:"文件暂不可用",
    watchYoutube:"在YouTube观看 ↗", charter:"谱师", organizer:"主办方", period:"活动期间", viewProject:"查看企划 ↗",
    loading:"加载中...", noCover:"暂无封面", songs:"首歌曲", chartCount:"张谱面",
  },
  "zh-TW": {
    home:"首頁", charts:"譜面列表", projects:"企劃列表", about:"關於本站", wiki:"WIKI ↗", discord:"DISCORD ↗", language:"語言",
    homeDescription:"用於記錄及分享由PCC成員製作的Phigros同人譜面與社群企劃的資料庫。",
    findCharts:"瀏覽譜面", viewProjects:"查看企劃", latestCharts:"最新譜面", viewAll:"查看全部", noData:"無法載入資料，請重新整理頁面。",
    noCharts:"尚未收錄譜面。", noProjects:"尚未收錄企劃。", projectDataError:"無法載入企劃資料。",
    chartIntro:"搜尋及篩選已收錄的譜面。", searchPlaceholder:"曲名、藝術家或譜師", allProjects:"所有企劃",
    newest:"最新優先", oldest:"最舊優先", titleSort:"依曲名排序", levelHigh:"難度由高至低", levelLow:"難度由低至高",
    noMatch:"沒有符合條件的譜面。", loadError:"無法載入資料，請重新整理頁面。", noChartFound:"找不到譜面。",
    noProjectFound:"找不到企劃。", noProjectCharts:"此企劃尚未收錄譜面。", projectIntro:"彙整PCC企劃及活動中的譜面。",
    participatingCharts:"參與譜面", aboutIntro:"PCC Chart Collection是一個官方譜面資料庫，用於整理及介紹由PCC成員製作的Phigros同人譜面與社群企劃。",
    aboutUnofficial:"本網站為同人專案，與Phigros官方及其權利方沒有任何關聯。",
    aboutRights:"收錄譜面、音訊、圖片等內容的權利均歸各自創作者及權利方所有。",
    allCharts:"所有譜面", availableCharts:"收錄譜面", playVideo:"遊玩影片", playVideos:"遊玩影片", filePreparing:"檔案暫不可用",
    watchYoutube:"在YouTube觀看 ↗", charter:"譜師", organizer:"主辦方", period:"活動期間", viewProject:"查看企劃 ↗",
    loading:"載入中...", noCover:"暫無封面", songs:"首歌曲", chartCount:"張譜面",
  },
} satisfies Record<Locale, Record<string, string>>;
type Key = keyof typeof messages.ja;
type ContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: (key: Key) => string };
const LanguageContext = createContext<ContextValue | null>(null);
const STORAGE_KEY = "pcc-language";

function detectLocale(): Locale {
  if (typeof navigator === "undefined") return "ja";
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith("zh")) return lang.includes("tw") || lang.includes("hk") || lang.includes("mo") ? "zh-TW" : "zh-CN";
  return lang.startsWith("en") ? "en" : "ja";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ja");
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      setLocaleState(saved === "ja" || saved === "en" || saved === "zh-CN" || saved === "zh-TW" ? saved : detectLocale());
    } catch { setLocaleState(detectLocale()); }
  }, []);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* Storage may be disabled. */ }
  };
  const value = useMemo<ContextValue>(() => ({ locale, setLocale, t: (key) => messages[locale][key] }), [locale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useI18n() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useI18n must be used within LanguageProvider");
  return value;
}
