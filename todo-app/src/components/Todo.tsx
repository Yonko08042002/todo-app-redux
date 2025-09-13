import { Row, Tag, Checkbox } from "antd";
import { useState } from "react";
import type { Priority } from "../redux/slices/TodoSlice";
import { useDispatch } from "react-redux";
import { toggleStatus } from "../redux/actions";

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
    dispatch(toggleStatus(id));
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
