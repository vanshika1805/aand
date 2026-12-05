'use client';

import dynamic from 'next/dynamic';
import type { ReactNode } from 'react';
import type { ToolComponentKey } from '@/content/tools/types';
import { cx } from '@/lib/utils';

const loading = () => (
  <div className="flex h-full min-h-[inherit] items-center justify-center rounded-[var(--radius-lg)] border border-line bg-surface-2 text-sm text-fg-3">
    Loading the tool…
  </div>
);

// One chunk per engine: a page downloads only the tool it shows. Tools that restore saved work from this device
// render on the client only (their first render reads storage); the rest are server-rendered in their sample state.
const GstCalc = dynamic(() => import('./impl/GstCalculator'), { loading });
const DocMaker = dynamic(() => import('./impl/DocumentMaker'), { ssr: false, loading });
const Thumbnail = dynamic(() => import('./impl/ThumbnailTool'), { loading });
const UpiQr = dynamic(() => import('./impl/UpiQr'), { loading });
const WaLink = dynamic(() => import('./impl/WhatsAppLink'), { loading });
const WordsTime = dynamic(() => import('./impl/WordsToMinutes'), { loading });
const CharCount = dynamic(() => import('./impl/CharacterCounter'), { loading });
const Discount = dynamic(() => import('./impl/DiscountCalculator'), { loading });
const Margin = dynamic(() => import('./impl/MarginCalculator'), { loading });
const Hourly = dynamic(() => import('./impl/HourlySalary'), { loading });
const Gratuity = dynamic(() => import('./impl/GratuityCalculator'), { loading });
const EpfEsi = dynamic(() => import('./impl/EpfEsiCalculator'), { loading });
const Gstin = dynamic(() => import('./impl/GstinValidator'), { loading });
const Msme = dynamic(() => import('./impl/MsmeChecker'), { loading });
const Utm = dynamic(() => import('./impl/UtmBuilder'), { loading });
const Contrast = dynamic(() => import('./impl/ContrastChecker'), { loading });
const Teleprompter = dynamic(() => import('./impl/Teleprompter'), { ssr: false, loading });
const ReviewQr = dynamic(() => import('./impl/ReviewLink'), { loading });
const Barcode = dynamic(() => import('./impl/BarcodeGenerator'), { loading });
// D-082 — document makers keep drafts on this device, so they render on the client only.
const Letter = dynamic(() => import('./impl/LetterMaker'), { ssr: false, loading });
const SalarySlip = dynamic(() => import('./impl/SalarySlip'), { ssr: false, loading });
const RentReceipt = dynamic(() => import('./impl/RentReceipt'), { ssr: false, loading });
const FeeReceipt = dynamic(() => import('./impl/FeeReceipt'), { ssr: false, loading });
const Certificate = dynamic(() => import('./impl/CertificateMaker'), { ssr: false, loading });
const IdCard = dynamic(() => import('./impl/IdCardMaker'), { ssr: false, loading });
const ReportCard = dynamic(() => import('./impl/ReportCard'), { ssr: false, loading });
const Timetable = dynamic(() => import('./impl/TimetableMaker'), { ssr: false, loading });
const PriceList = dynamic(() => import('./impl/PriceList'), { ssr: false, loading });
const MediaKit = dynamic(() => import('./impl/MediaKit'), { ssr: false, loading });
const Favicon = dynamic(() => import('./impl/FaviconGenerator'), { ssr: false, loading });
const Ypp = dynamic(() => import('./impl/YppChecker'), { ssr: false, loading });
const FoodCost = dynamic(() => import('./impl/FoodCost'), { loading });
const Reorder = dynamic(() => import('./impl/ReorderCalculator'), { loading });
const FuelCost = dynamic(() => import('./impl/FuelCost'), { loading });
const Schema = dynamic(() => import('./impl/SchemaGenerator'), { loading });
const Robots = dynamic(() => import('./impl/RobotsGenerator'), { loading });
const SafeZone = dynamic(() => import('./impl/SafeZone'), { loading });
const IgGrid = dynamic(() => import('./impl/GridPlanner'), { loading });
// D-083 — tax calculators. The two GST date tools start from today's date, so they render on the client only.
const IncomeTax = dynamic(() => import('./impl/IncomeTaxCalculator'), { loading });
const Hra = dynamic(() => import('./impl/HraCalculator'), { loading });
const Ctc = dynamic(() => import('./impl/CtcCalculator'), { loading });
const Tds = dynamic(() => import('./impl/TdsFinder'), { loading });
const GstLateFee = dynamic(() => import('./impl/GstLateFee'), { ssr: false, loading });
const GstDueDates = dynamic(() => import('./impl/GstDueDates'), { ssr: false, loading });
const EInvoice = dynamic(() => import('./impl/EInvoiceChecker'), { loading });
const Paycheck = dynamic(() => import('./impl/PaycheckCalculator'), { loading });
const SeTax = dynamic(() => import('./impl/SeTaxCalculator'), { loading });
const SalesTax = dynamic(() => import('./impl/SalesTaxCalculator'), { loading });
const Hsn = dynamic(() => import('./impl/HsnFinder'), { loading });
// D-085 — Google API tools
const YtTags = dynamic(() => import('./impl/YouTubeTags'), { loading });
const YtChannel = dynamic(() => import('./impl/YouTubeChannelId'), { loading });
const YtComments = dynamic(() => import('./impl/CommentPicker'), { loading });
const PageSpeed = dynamic(() => import('./impl/PageSpeedChecker'), { loading });
// D-086
const Palette = dynamic(() => import('./impl/PaletteGenerator'), { loading });
const MsmeInterest = dynamic(() => import('./impl/MsmeInterest'), { ssr: false, loading });
const Construction = dynamic(() => import('./impl/ConstructionCost'), { loading });
const YtEarnings = dynamic(() => import('./impl/YouTubeEarnings'), { loading });
// D-087: country tools for the UK, UAE, Canada and other VAT/GST markets
const Vat = dynamic(() => import('./impl/VatCalculator'), { loading });
const CaSalesTax = dynamic(() => import('./impl/CanadaSalesTax'), { loading });
const UaeGratuity = dynamic(() => import('./impl/UaeGratuity'), { loading });
const UkSalary = dynamic(() => import('./impl/UkSalary'), { loading });

function render(key: ToolComponentKey, props?: Record<string, string>): ReactNode {
  switch (key) {
    case 'gst-calc':
      return <GstCalc />;
    case 'doc-maker':
      return <DocMaker kind={props?.kind ?? 'invoice'} market={props?.market === 'in' ? 'in' : 'us'} locale={props?.locale} />;
    case 'thumbnail':
      return <Thumbnail />;
    case 'upi-qr':
      return <UpiQr />;
    case 'wa-link':
      return <WaLink />;
    case 'words-time':
      return <WordsTime />;
    case 'char-count':
      return <CharCount />;
    case 'discount':
      return <Discount />;
    case 'margin':
      return <Margin />;
    case 'hourly':
      return <Hourly />;
    case 'gratuity':
      return <Gratuity />;
    case 'epf-esi':
      return <EpfEsi />;
    case 'gstin':
      return <Gstin />;
    case 'msme':
      return <Msme />;
    case 'utm':
      return <Utm />;
    case 'contrast':
      return <Contrast />;
    case 'teleprompter':
      return <Teleprompter />;
    case 'review-qr':
      return <ReviewQr />;
    case 'barcode':
      return <Barcode />;
    case 'letter':
      return <Letter kind={props?.kind ?? 'offer'} />;
    case 'salary-slip':
      return <SalarySlip />;
    case 'rent-receipt':
      return <RentReceipt />;
    case 'fee-receipt':
      return <FeeReceipt />;
    case 'certificate':
      return <Certificate />;
    case 'id-card':
      return <IdCard />;
    case 'report-card':
      return <ReportCard />;
    case 'timetable':
      return <Timetable />;
    case 'price-list':
      return <PriceList kind={props?.kind ?? 'menu'} />;
    case 'food-cost':
      return <FoodCost />;
    case 'reorder':
      return <Reorder />;
    case 'fuel-cost':
      return <FuelCost />;
    case 'favicon':
      return <Favicon />;
    case 'schema':
      return <Schema />;
    case 'robots':
      return <Robots mode={props?.mode ?? 'robots'} />;
    case 'safe-zone':
      return <SafeZone preset={props?.preset ?? 'vertical'} />;
    case 'ig-grid':
      return <IgGrid />;
    case 'media-kit':
      return <MediaKit />;
    case 'ypp':
      return <Ypp />;
    case 'income-tax':
      return <IncomeTax />;
    case 'hra':
      return <Hra />;
    case 'ctc':
      return <Ctc />;
    case 'tds':
      return <Tds />;
    case 'gst-late-fee':
      return <GstLateFee />;
    case 'gst-due-dates':
      return <GstDueDates />;
    case 'einvoice':
      return <EInvoice />;
    case 'paycheck':
      return <Paycheck />;
    case 'se-tax':
      return <SeTax />;
    case 'sales-tax':
      return <SalesTax />;
    case 'hsn':
      return <Hsn />;
    case 'yt-tags':
      return <YtTags />;
    case 'yt-channel':
      return <YtChannel />;
    case 'yt-comments':
      return <YtComments />;
    case 'pagespeed':
      return <PageSpeed />;
    case 'palette':
      return <Palette />;
    case 'msme-interest':
      return <MsmeInterest />;
    case 'construction':
      return <Construction />;
    case 'yt-earnings':
      return <YtEarnings />;
    case 'vat':
      return <Vat country={props?.country} />;
    case 'ca-sales-tax':
      return <CaSalesTax />;
    case 'uae-gratuity':
      return <UaeGratuity />;
    case 'uk-salary':
      return <UkSalary />;
  }
}

export function ToolLoader({ component, props, reserve, className }: { component: ToolComponentKey; props?: Record<string, string>; reserve?: string; className?: string }) {
  return <div className={cx(reserve, className)}>{render(component, props)}</div>;
}
