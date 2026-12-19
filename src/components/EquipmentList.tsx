// รายการอุปกรณ์ทั้งหมด
//
// CP1
//   - เขียน interface ListProps ที่มี items: Equipment[]
//   - คืน <ul> ที่ใช้ items.map สร้าง <EquipmentRow> ทีละชิ้น ใส่ key={item.id}
//
// CP2
//   - รับ onBorrow, onReturn, onRemove จาก App แล้วส่งต่อให้ EquipmentRow
import type { Equipment } from "../types";
import { EquipmentRow } from "./EquipmentRow";

interface ListProps {
  items: Equipment[];
}


export function EquipmentList({items} : ListProps ) {
  return <ul>
    {items.map((item) => (
      <li key={item.id}>
        {item.name}  
        {item.borrowedBy && (
          <small>ผู้ยืม {item.borrowedBy}</small>
        )}
        {item.status === "available" && (
          <small>ว่าง</small>
        )}
        <button>
          {item.status === "available" ? "ยืม"  : "คืน"}
        </button>
        <button>{"ลบ"}</button>
      </li>
    ))}
  </ul>;
}
