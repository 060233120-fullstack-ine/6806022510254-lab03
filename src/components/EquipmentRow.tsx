// อุปกรณ์หนึ่งแถว
//
// CP1
//   - เขียน interface RowProps แล้วรับ { item }: RowProps
//   - แสดง "กล้อง · ว่าง" หรือ "โปรเจกเตอร์ · อาจารย์ยืม"
//   - ปุ่ม "ยืม" เมื่อว่าง หรือ "คืน" เมื่อถูกยืม และปุ่ม "ลบ" ทุกแถว
//   - import "./EquipmentRow.css" แล้วเลือก className เป็น "row free" หรือ "row busy"
//
// CP2
//   - รับ onBorrow, onReturn, onRemove ชนิด (id: number) => void

import type { Equipment } from "../types";
import "./EquipmentRow.css";

//   - ปุ่มเรียกฟังก์ชันที่รับมา เช่น onClick={() => onBorrow(item.id)}
interface RowProps {
  item: Equipment
}


export function EquipmentRow({item} : RowProps) {
  return <li>
     {/* {item.name}  
        {item.borrowedBy && (
          <small>ผู้ยืม {item.borrowedBy}</small>
        )}
        {item.status === "available" && (
          <small>ว่าง</small>
        )}
        <button>
          {item.status === "available" ? "ยืม"  : "คืน"}
        </button>
        <button>{"ลบ"}</button> */}
    </li>;
}
