export class Driver {
  id: string;
  name: string;
  isOnline: boolean;

  constructor(props: { id: string; name: string; isOnline: boolean }) {
    this.id = props.id;
    this.name = props.name;
    this.isOnline = props.isOnline;
  }
}
