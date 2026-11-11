// Kiểu dữ liệu môn Toán: câu hỏi được tạo ngẫu nhiên theo từng chủ đề.

export type MathGrade = 1 | 2 | 3;

/** Các trò chơi môn Toán */
export type MathActId =
  'mListen' | 'mCount' | 'mQuick' | 'mCompare' | 'mMissing' | 'mWord' | 'mClock' | 'mShape' | 'mMeasure';

export type ShapeId = 'circle' | 'square' | 'triangle' | 'rect' | 'quad' | 'cube' | 'box';

/** Hình minh hoạ cho câu hỏi */
export type Visual =
  /** Phép tính / dãy kí hiệu; null = ô trống "?" */
  | { t: 'expr'; parts: (string | number | null)[] }
  /** Chỉ có nút loa (nghe rồi chọn) */
  | { t: 'listen' }
  /** Một số hoặc chữ thật to (vd số La Mã) */
  | { t: 'big'; text: string }
  /** Đếm đồ vật; `groups` = chia thành nhóm (phép nhân) */
  | { t: 'count'; pic: string; n: number; groups?: number }
  /** Khối trăm, thanh chục, khối lẻ (giá trị theo vị trí) */
  | { t: 'blocks'; h: number; tens: number; ones: number }
  /** So sánh hai vế */
  | { t: 'compare'; a: string; b: string }
  /** Dãy số có một ô trống */
  | { t: 'seq'; items: (number | null)[] }
  | { t: 'clock'; h: number; m: number }
  | { t: 'shape'; shape: ShapeId; color: string }
  /** Nhiều hình để đếm */
  | { t: 'shapes'; list: { shape: ShapeId; color: string }[] }
  /** Hình chia n phần bằng nhau, tô màu 1 phần */
  | { t: 'fraction'; n: number; kind: 'circle' | 'bar' }
  /** Thước kẻ đo một đồ vật dài `cm` xăng-ti-mét */
  | { t: 'ruler'; cm: number; pic: string }
  /** Hình chữ nhật có ghi độ dài cạnh */
  | { t: 'rect'; w: number; h: number; unit: string }
  /** Đường gấp khúc có ghi độ dài từng đoạn */
  | { t: 'polyline'; segs: number[]; unit: string }
  /** Các tờ tiền */
  | { t: 'money'; notes: number[] }
  /** Đề bài bằng chữ (toán đố) */
  | { t: 'text'; text: string; pic?: string };

export interface MathQ {
  /** Lời yêu cầu ngắn hiện phía trên (vd "Tính nhẩm") */
  ask: string;
  visual: Visual;
  /** Các đoạn máy đọc lần lượt (tiếng Việt) */
  say: string[];
  options: string[];
  answer: string;
  /** Tóm tắt câu hỏi cho danh sách câu sai (không lộ đáp án) */
  label: string;
}

export type Gen = () => MathQ;

export interface MathTopic {
  subject: 'math';
  id: string;
  grade: MathGrade;
  icon: string;
  title: string;
  vi: string;
  color: string;
  gens: Partial<Record<MathActId, Gen>>;
}
