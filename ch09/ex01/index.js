export class C{
    static method(){ //Cにクラスメソッドmethodを定義する。
        return 1;
    }

    method(){ //Cにインスタンスメソッドmethodを定義する。
        return 2;
    }

    static C = class { //クラスCにstaticフィールドCを定義すると、C.Cでアクセスできる。
        static method(){ //C.Cにクラスメソッドmethodを定義する。
            return 3;
        }
        
        method(){ //C.Cにインスタンスメソッドmethodを定義する。
            return 4;
        }
    }

    C = class { //クラスCにインスタンスフィールドCを定義すると、new C().Cでアクセスできる。
        static method(){ //インスタンスフィールドCに入れるクラスに、クラスメソッドmethodを定義する。
            return 5;
        }
        
        method(){ //インスタンスフィールドCに入れるクラスに、インスタンスメソッドmethodを定義する。
            return 6;
        }
    }
}