import { Row, Tag, Checkbox } from "antd";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { todoListSlice } from "../redux/slices/TodoSlice";
import type { Priority } from "../type";
const priorityColorMapping = {
  High: "red",
  Medium: "blue",
  Low: "gray",
};

export type TodoProps = {
  id: string;
  name: string;
  prioriry: Priority;
  compeleted: boolean;
};

export default function Todo({ name, prioriry, compeleted, id }: TodoProps) {
  const [checked, setChecked] = useState(compeleted);
  const dispatch = useDispatch();

  const toggleCheckbox = () => {
    setChecked(!checked);
    dispatch(todoListSlice.actions.toggleStatus(id));
  };

  return (
    <Row
      justify="space-between"
      style={{
        marginBottom: 3,
        ...(checked ? { opacity: 0.5, textDecoration: "line-through" } : {}),
      }}
    >
      <Checkbox checked={checked} onChange={toggleCheckbox}>
        {name}
      </Checkbox>
      <Tag color={priorityColorMapping[prioriry]} style={{ margin: 0 }}>
        {prioriry}
      </Tag>
    </Row>
  );
}
